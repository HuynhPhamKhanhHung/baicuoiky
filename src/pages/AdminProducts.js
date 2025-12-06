import React, { useState, useEffect } from "react";
import { db } from "../firebase/config"; // CHỈ import db, không import storage
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  addDoc,
} from "firebase/firestore";
import "./AdminProducts.css";

const AdminProducts = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "gau-bong",
    stock: "10",
    rating: "5",
    image: "", // Thêm trường image URL
  });

  // Lấy danh sách sản phẩm
  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const productsList = [];
      querySnapshot.forEach((doc) => {
        productsList.push({ id: doc.id, ...doc.data() });
      });
      setProducts(productsList);
    } catch (error) {
      console.error("Lỗi khi tải sản phẩm:", error);
      alert("Lỗi khi tải sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Xóa sản phẩm
  const handleDelete = async (productId, productName) => {
    if (!window.confirm(`Bạn có chắc muốn xóa "${productName}"?`)) return;

    try {
      await deleteDoc(doc(db, "products", productId));
      setProducts(products.filter((p) => p.id !== productId));
      alert("✅ Đã xóa sản phẩm thành công!");
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      alert("❌ Lỗi khi xóa sản phẩm!");
    }
  };

  // Thêm sản phẩm mới
  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (!newProduct.name.trim()) {
      alert("Vui lòng nhập tên sản phẩm!");
      return;
    }

    if (!newProduct.price || parseFloat(newProduct.price) <= 0) {
      alert("Vui lòng nhập giá hợp lệ!");
      return;
    }

    try {
      // Sử dụng link ảnh từ người dùng, nếu không có thì dùng ảnh mặc định
      let imageUrl =
        newProduct.image.trim() ||
        "https://via.placeholder.com/300x300?text=Gấu+Bông";

      // Thêm vào Firestore
      const docRef = await addDoc(collection(db, "products"), {
        name: newProduct.name.trim(),
        price: parseFloat(newProduct.price),
        description: newProduct.description.trim(),
        category: newProduct.category,
        stock: parseInt(newProduct.stock),
        rating: parseFloat(newProduct.rating),
        image: imageUrl,
        createdAt: new Date(),
        createdBy: user.uid,
        createdByName: user.email,
      });

      // Thêm vào state
      const addedProduct = {
        id: docRef.id,
        name: newProduct.name.trim(),
        price: parseFloat(newProduct.price),
        description: newProduct.description.trim(),
        category: newProduct.category,
        stock: parseInt(newProduct.stock),
        rating: parseFloat(newProduct.rating),
        image: imageUrl,
      };

      setProducts([...products, addedProduct]);

      // Reset form
      setNewProduct({
        name: "",
        price: "",
        description: "",
        category: "gau-bong",
        stock: "10",
        rating: "5",
        image: "", // Reset trường ảnh
      });
      setShowAddForm(false);

      alert("✅ Thêm sản phẩm thành công!");
    } catch (error) {
      console.error("Lỗi khi thêm sản phẩm:", error);
      alert("❌ Lỗi khi thêm sản phẩm: " + error.message);
    }
  };

  if (!user) {
    return (
      <div className="admin-login-required">
        <h2>🔐 Vui lòng đăng nhập với tài khoản admin</h2>
        <p>Email: admin@gmail.com</p>
      </div>
    );
  }

  return (
    <div className="admin-products-page">
      <div className="admin-header">
        <h1>⚙️ Quản Lý Sản Phẩm</h1>
        <p className="admin-subtitle">
          Xin chào, <strong>{user.email}</strong> | Tổng sản phẩm:{" "}
          <strong>{products.length}</strong>
        </p>
      </div>

      <div className="admin-controls">
        <button
          className="btn-add-product"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "✖️ Đóng form" : "➕ Thêm Sản Phẩm Mới"}
        </button>
        <button className="btn-refresh" onClick={fetchProducts}>
          🔄 Làm mới
        </button>
      </div>

      {/* Form thêm sản phẩm */}
      {showAddForm && (
        <div className="add-product-form">
          <h3>📝 Thêm Sản Phẩm Mới</h3>
          <form onSubmit={handleAddProduct}>
            <div className="form-row">
              <div className="form-group">
                <label>Tên sản phẩm *</label>
                <input
                  type="text"
                  placeholder="VD: Gấu bông Teddy lớn"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Giá (VND) *</label>
                <input
                  type="number"
                  placeholder="VD: 199000"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Mô tả</label>
              <textarea
                placeholder="Mô tả chi tiết về sản phẩm..."
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, description: e.target.value })
                }
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Danh mục</label>
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                >
                  <option value="gau-bong">🧸 Gấu bông</option>
                  <option value="thu-bong">🐻 Thú bông</option>
                  <option value="qua-tang">🎁 Quà tặng</option>
                </select>
              </div>

              <div className="form-group">
                <label>Số lượng</label>
                <input
                  type="number"
                  placeholder="Số lượng tồn"
                  value={newProduct.stock}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, stock: e.target.value })
                  }
                  min="0"
                />
              </div>

              <div className="form-group">
                <label>Đánh giá (1-5)</label>
                <input
                  type="number"
                  placeholder="Đánh giá"
                  value={newProduct.rating}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, rating: e.target.value })
                  }
                  min="1"
                  max="5"
                  step="0.1"
                />
              </div>
            </div>

            {/* ĐÃ THAY ĐỔI: Trường nhập link ảnh thay vì upload file */}
            <div className="form-group">
              <label>Link Ảnh sản phẩm</label>
              <input
                type="url"
                placeholder="https://example.com/anh-san-pham.jpg"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
              />
              <small className="form-help">
                Nhập đường dẫn URL đầy đủ đến ảnh sản phẩm
              </small>

              {/* Hiển thị xem trước nếu có link ảnh */}
              {newProduct.image && (
                <div className="image-preview">
                  <p>Xem trước ảnh:</p>
                  <img
                    src={newProduct.image}
                    alt="Preview"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300x300?text=Ảnh+không+tồn+tại";
                      e.target.title = "Không thể tải ảnh từ link này";
                    }}
                  />
                  <p className="image-link-preview">
                    📋 Link: {newProduct.image}
                  </p>
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-submit">
                ✅ Lưu Sản Phẩm
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  setShowAddForm(false);
                  setNewProduct({
                    name: "",
                    price: "",
                    description: "",
                    category: "gau-bong",
                    stock: "10",
                    rating: "5",
                    image: "", // Reset link ảnh
                  });
                }}
              >
                ❌ Hủy
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Danh sách sản phẩm */}
      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Đang tải sản phẩm...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="no-products">
          <p>📭 Chưa có sản phẩm nào trong cửa hàng.</p>
          <p>Hãy thêm sản phẩm đầu tiên!</p>
          <button
            className="btn-add-first"
            onClick={() => setShowAddForm(true)}
          >
            ➕ Thêm sản phẩm đầu tiên
          </button>
        </div>
      ) : (
        <div className="products-list">
          <h3>📋 Danh sách sản phẩm ({products.length})</h3>
          <div className="products-table">
            <table>
              <thead>
                <tr>
                  <th>Ảnh</th>
                  <th>Tên sản phẩm</th>
                  <th>Giá</th>
                  <th>Số lượng</th>
                  <th>Đánh giá</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-thumb"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/50x50?text=Ảnh+Lỗi";
                        }}
                      />
                    </td>
                    <td>
                      <strong>{product.name}</strong>
                      <small>
                        {product.category === "gau-bong" ? " 🧸" : " 🐻"}
                      </small>
                    </td>
                    <td>{product.price.toLocaleString()}₫</td>
                    <td>{product.stock}</td>
                    <td>
                      {"⭐".repeat(Math.floor(product.rating))} {product.rating}
                    </td>
                    <td>
                      <button
                        className="btn-edit"
                        onClick={() =>
                          alert("Chức năng sửa sẽ có trong phiên bản sau")
                        }
                      >
                        ✏️ Sửa
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(product.id, product.name)}
                      >
                        🗑️ Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;

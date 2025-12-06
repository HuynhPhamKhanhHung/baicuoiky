import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/productService";
import "./Products.css";

const Products = ({ onAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const productsData = await getAllProducts();
        console.log("📦 Sản phẩm loaded:", productsData);
        setProducts(productsData);
      } catch (error) {
        console.error("❌ Lỗi tải sản phẩm:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products
    .filter(
      (product) =>
        product?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product?.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price-low") return (a.price || 0) - (b.price || 0);
      if (sortBy === "price-high") return (b.price || 0) - (a.price || 0);
      return 0;
    });

  if (loading) {
    return (
      <div className="products-page">
        <div className="container">
          <div className="loading">
            <div className="spinner">🧸</div>
            <p>Đang tải sản phẩm...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* TIÊU ĐỀ */}
        <h1>Sản Phẩm Gấu Bông</h1>

        {/* PHẦN TÌM KIẾM VÀ SẮP XẾP - TRÊN CÙNG */}
        <div className="products-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Tìm kiếm gấu bông..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="sort-box">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Sắp xếp theo tên</option>
              <option value="price-low">Giá thấp đến cao</option>
              <option value="price-high">Giá cao đến thấp</option>
            </select>
          </div>
        </div>

        {/* SỐ LƯỢNG SẢN PHẨM */}
        <div className="products-count">
          Hiển thị {filteredProducts.length} sản phẩm
        </div>

        {/* LƯỚI SẢN PHẨM - XẾP HÀNG NGANG PHÍA DƯỚI */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))
          ) : (
            <div className="no-products">
              <p>Không tìm thấy sản phẩm phù hợp</p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="clear-search-btn"
                >
                  Xóa tìm kiếm
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

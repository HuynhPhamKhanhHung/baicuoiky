import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Cart from "./components/Cart";
import AdminPanel from "./components/AdminPanel";
import AdminProducts from "./pages/AdminProducts"; // THÊM IMPORT NÀY
import Login from "./components/Login";
import { auth, db } from "./firebase/config";
import { doc, getDoc } from "firebase/firestore";
import "./App.css";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState("user");
  const [showLogin, setShowLogin] = useState(false);

  // Kiểm tra trạng thái đăng nhập
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        try {
          // Lấy role từ Firestore
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            setUserRole(userDoc.data().role || "user");
          } else {
            // Nếu là admin@gmail.com nhưng chưa có trong Firestore
            if (currentUser.email === "admin@gmail.com") {
              setUserRole("admin");
            } else {
              setUserRole("user");
            }
          }
        } catch (error) {
          console.error("Error getting user role:", error);
          // Mặc định là user, trừ admin@gmail.com
          if (currentUser.email === "admin@gmail.com") {
            setUserRole("admin");
          } else {
            setUserRole("user");
          }
        }
      } else {
        setUserRole("user");
      }
    });

    return () => unsubscribe();
  }, []);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });

    alert("Đã thêm vào giỏ hàng!");
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const checkout = () => {
    if (cartItems.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    // Kiểm tra đăng nhập trước khi thanh toán
    if (!user) {
      alert("Vui lòng đăng nhập để thanh toán!");
      setShowLogin(true);
      return;
    }

    alert("Cảm ơn bạn đã mua hàng! Đơn hàng sẽ được xử lý sớm.");
    setCartItems([]);
  };

  // Component bảo vệ route Admin
  const ProtectedAdminRoute = ({ children }) => {
    if (!user) {
      setShowLogin(true);
      return <Navigate to="/" />;
    }

    if (userRole !== "admin") {
      alert("Bạn không có quyền truy cập trang quản trị!");
      return <Navigate to="/" />;
    }

    return children;
  };

  // Component bảo vệ route Cart (yêu cầu đăng nhập)
  const ProtectedCartRoute = ({ children }) => {
    if (!user && cartItems.length > 0) {
      alert("Vui lòng đăng nhập để xem giỏ hàng!");
      setShowLogin(true);
      return <Navigate to="/products" />;
    }

    return children;
  };

  return (
    <Router>
      <div className="App">
        <Header
          cartItems={cartItems}
          user={user}
          userRole={userRole}
          onLoginClick={() => setShowLogin(true)}
        />

        {/* Login Modal */}
        {showLogin && (
          <Login onClose={() => setShowLogin(false)} setUser={setUser} />
        )}

        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route
              path="/products"
              element={<Products onAddToCart={addToCart} />}
            />
            <Route path="/contact" element={<Contact />} />

            {/* Cart route - yêu cầu đăng nhập nếu có sản phẩm */}
            <Route
              path="/cart"
              element={
                <ProtectedCartRoute>
                  <Cart
                    cartItems={cartItems}
                    onUpdateQuantity={updateQuantity}
                    onRemoveItem={removeFromCart}
                    onCheckout={checkout}
                  />
                </ProtectedCartRoute>
              }
            />

            {/* Admin Dashboard - Chỉ admin truy cập */}
            <Route
              path="/admin"
              element={
                <ProtectedAdminRoute>
                  <AdminPanel user={user} />
                </ProtectedAdminRoute>
              }
            />

            {/* Admin Products Management - Chỉ admin truy cập */}
            <Route
              path="/admin/products"
              element={
                <ProtectedAdminRoute>
                  <AdminProducts user={user} />
                </ProtectedAdminRoute>
              }
            />

            {/* Route fallback - Redirect về trang chủ */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

import React from "react";
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import "./Header.css";

const Header = ({ cartItems = [], user, userRole, onLoginClick }) => {
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // App component sẽ tự cập nhật qua auth listener
      alert("Đã đăng xuất thành công!");
    } catch (error) {
      console.error("Lỗi đăng xuất:", error);
      alert("Có lỗi khi đăng xuất!");
    }
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          🧸 Shop Gấu Bông
        </Link>

        <nav className="nav">
          <Link to="/" className="nav-link">
            Trang Chủ
          </Link>
          <Link to="/products" className="nav-link">
            Sản Phẩm
          </Link>
          <Link to="/contact" className="nav-link">
            Liên Hệ
          </Link>

          {/* Hiển thị Admin Panel link nếu là admin */}
          {userRole === "admin" && (
            <>
              <Link to="/admin" className="nav-link admin-link">
                ⚙️ Dashboard
              </Link>
              <Link to="/admin/products" className="nav-link admin-link">
                📦 Sản Phẩm
              </Link>
            </>
          )}

          <Link to="/cart" className="nav-link cart-link">
            🛒 Giỏ Hàng
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </Link>

          {/* Nút Login/Logout */}
          {user ? (
            <>
              <span className="nav-link user-info">
                {userRole === "admin" ? "👑 " : "👋 "}
                {user.displayName || user.email?.split("@")[0] || "Người dùng"}
              </span>
              <button onClick={handleLogout} className="nav-link logout-btn">
                Đăng Xuất
              </button>
            </>
          ) : (
            <button onClick={onLoginClick} className="nav-link login-btn">
              👤 Đăng Nhập
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

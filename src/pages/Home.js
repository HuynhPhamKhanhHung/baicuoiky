import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section với chữ đổi màu */}
      <section className="hero">
        <div className="hero-background">
          <img
            src="https://pbs.twimg.com/media/GjCCklubgAAB53p.jpg"
            alt="Gấu bông background"
          />
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="color-changing-text">Chào Mừng</span>
            </h1>
            <h2 className="hero-subtitle">
              <span className="color-changing-text">Đến Shop</span>
            </h2>
            <h3 className="hero-brand">
              <span className="rainbow-text">Gấu Bông</span>
            </h3>
            <p className="hero-description">
              Nơi tìm thấy những người bạn gấu bông đáng yêu nhất.
            </p>
            <Link to="/products" className="cta-button rainbow-glow">
              Mua Ngay 🌈
            </Link>
          </div>
        </div>
      </section>

      {/* Các section khác */}
      <section className="features">
        <div className="container">
          <h2 className="section-title rainbow-text">
            Tại Sao Chọn Chúng Tôi?
          </h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon color-changing">🚚</div>
              <h3>Miễn Phí Vận Chuyển</h3>
              <p>Cho đơn hàng từ 500K</p>
            </div>

            <div className="feature">
              <div className="feature-icon color-changing">🎁</div>
              <h3>Quà Tặng Đặc Biệt</h3>
              <p>Đóng gói quà miễn phí</p>
            </div>

            <div className="feature">
              <div className="feature-icon color-changing">⭐</div>
              <h3>Chất Lượng Cao</h3>
              <p>100% nguyên liệu an toàn</p>
            </div>

            <div className="feature">
              <div className="feature-icon color-changing">💝</div>
              <h3>Dịch Vụ Tận Tâm</h3>
              <p>Hỗ trợ 24/7</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🧸 Shop Gấu Bông</h3>
            <p>Mang đến những chú gấu bông chất lượng và đáng yêu nhất</p>
          </div>

          <div className="footer-section">
            <h4>Liên Hệ</h4>
            <p>📞 0901.234.567</p>
            <p>📧 hello@shopgaubong.com</p>
            <p>📍 123 Đường ABC, Quận 1, TP.HCM</p>
          </div>

          <div className="footer-section">
            <h4>Theo Dõi Chúng Tôi</h4>
            <p>Facebook | Instagram | TikTok</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Shop Gấu Bông. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

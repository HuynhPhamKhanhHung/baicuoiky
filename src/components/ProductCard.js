import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image || "/images/default-bear.jpg"}
          alt={product.name}
          onError={(e) => {
            e.target.src = "/images/default-bear.jpg";
          }}
        />
        <div className="product-overlay">
          <button className="quick-view-btn">👀 Xem Nhanh</button>
        </div>
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">
          {product.description || "Thú bông siêu cute nhập khẩu từ Nhật Bản"}
        </p>
        <div className="product-price">
          {product.price ? product.price.toLocaleString() + " VNĐ" : "Liên hệ"}
        </div>

        <button
          className="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={!product.price}
        >
          {product.price ? "Thêm Vào Giỏ" : "Liên Hệ"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

import React from "react";
import "./Cart.css";

const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <h2>Giỏ Hàng Trống</h2>
        <p>Hãy thêm những chú gấu bông đáng yêu vào giỏ hàng nào!</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Giỏ Hàng Của Bạn</h2>
        <span className="item-count">{cartItems.length} sản phẩm</span>
      </div>

      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img
              src={item.image || "/images/default-bear.jpg"}
              alt={item.name}
              onError={(e) => {
                e.target.src = "/images/default-bear.jpg";
              }}
            />

            <div className="item-info">
              <h4>{item.name}</h4>
              <p className="item-price">{item.price.toLocaleString()} VNĐ</p>
            </div>

            <div className="quantity-controls">
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                −
              </button>
              <span className="quantity">{item.quantity}</span>
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>

            <div className="item-total">
              {(item.price * item.quantity).toLocaleString()} VNĐ
            </div>

            <button
              className="remove-btn"
              onClick={() => onRemoveItem(item.id)}
              title="Xóa sản phẩm"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-total">
          <span>Tổng cộng:</span>
          <strong>{total.toLocaleString()} VNĐ</strong>
        </div>

        <div className="cart-actions">
          <button className="continue-shopping">← Tiếp Tục Mua Hàng</button>
          <button className="checkout-btn" onClick={onCheckout}>
            Thanh Toán →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { auth, db } from "../firebase/config";
import { setDoc, doc } from "firebase/firestore";
import "./Login.css";

const Login = ({ onClose, setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let userCredential;

      if (isLogin) {
        // Đăng nhập
        userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
      } else {
        // Đăng ký
        userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        // Lưu thông tin user vào Firestore (mặc định role là user)
        await setDoc(doc(db, "users", userCredential.user.uid), {
          email: email,
          role: "user",
          createdAt: new Date(),
          displayName: email.split("@")[0],
        });
      }

      // setUser sẽ được gọi từ App component qua auth listener
      onClose();
      alert(`${isLogin ? "Đăng nhập" : "Đăng ký"} thành công!`);
    } catch (err) {
      console.error("Auth error:", err);

      let errorMessage = "Đã xảy ra lỗi!";

      switch (err.code) {
        case "auth/invalid-email":
          errorMessage = "Email không hợp lệ!";
          break;
        case "auth/user-not-found":
          errorMessage = "Không tìm thấy tài khoản!";
          break;
        case "auth/wrong-password":
          errorMessage = "Mật khẩu không đúng!";
          break;
        case "auth/email-already-in-use":
          errorMessage = "Email đã được sử dụng!";
          break;
        case "auth/weak-password":
          errorMessage = "Mật khẩu quá yếu (ít nhất 6 ký tự)!";
          break;
        case "auth/operation-not-allowed":
          errorMessage =
            "Phương thức đăng nhập chưa được bật. Vui lòng bật Email/Password trong Firebase Console.";
          break;
        default:
          errorMessage = err.message || "Lỗi không xác định";
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-modal"
      onClick={(e) => {
        if (e.target.className === "login-modal" && !loading) {
          onClose();
        }
      }}
    >
      <div className="login-content">
        <h2>{isLogin ? "Đăng Nhập" : "Đăng Ký"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email của bạn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
            minLength="6"
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Đang xử lý..." : isLogin ? "Đăng Nhập" : "Đăng Ký"}
          </button>
        </form>
        <p>
          {isLogin ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
          <span
            className="toggle-link"
            onClick={() => {
              if (!loading) {
                setIsLogin(!isLogin);
                setError("");
              }
            }}
          >
            {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
          </span>
        </p>
        <button className="close-btn" onClick={onClose} disabled={loading}>
          ✕
        </button>
      </div>
    </div>
  );
};

export default Login;

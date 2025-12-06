import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // Thêm storage cho ảnh sản phẩm

const firebaseConfig = {
  apiKey: "AIzaSyD6hHbVdEv6ytSCYYCCw2YEZRNn5tRxZko",
  authDomain: "shop-c095b.firebaseapp.com",
  projectId: "shop-c095b",
  storageBucket: "shop-c095b.firebasestorage.app",
  messagingSenderId: "232311496299",
  appId: "1:232311496299:web:b71056511825851b3a5b2e",
  measurementId: "G-8SVF9LRV27",
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Khởi tạo các services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app); // Storage cho ảnh

export { auth, db, storage };

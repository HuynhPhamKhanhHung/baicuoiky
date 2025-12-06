import { auth, db } from "./config";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

const setupAdmin = async () => {
  try {
    // 1. Tạo user admin
    const adminCredential = await createUserWithEmailAndPassword(
      auth,
      "admin@shop.com",
      "Admin123!" // Thay đổi mật khẩu mạnh
    );

    const adminUser = adminCredential.user;

    // 2. Lưu thông tin admin vào Firestore
    await setDoc(doc(db, "users", adminUser.uid), {
      email: adminUser.email,
      role: "admin",
      createdAt: new Date(),
      displayName: "Quản Trị Viên",
    });

    console.log("✅ Admin created successfully!");
    console.log("Email: admin@shop.com");
    console.log("UID:", adminUser.uid);
  } catch (error) {
    console.error("Error creating admin:", error);
  }
};

// Chạy hàm này 1 lần
// setupAdmin();

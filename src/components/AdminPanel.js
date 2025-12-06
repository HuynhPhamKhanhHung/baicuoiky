import React, { useState, useEffect } from "react";
import { db, storage } from "../firebase/config";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "./AdminPanel.css";

const AdminPanel = ({ user }) => {
  // ... (giữ nguyên code trước đó, chỉ cập nhật nơi cần user)

  // Thêm sản phẩm mới
  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      // Upload ảnh
      let imageUrl = "";
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      // Thêm sản phẩm vào Firestore - THÊM createdBy từ user
      const docRef = await addDoc(collection(db, "products"), {
        ...newProduct,
        price: parseFloat(newProduct.price),
        stock: parseInt(newProduct.stock),
        rating: parseFloat(newProduct.rating),
        image: imageUrl || "https://via.placeholder.com/300x300",
        createdAt: new Date(),
        createdBy: user.uid, // Thêm user ID
        createdByName: user.email, // Thêm tên người tạo
      });

      // ... (phần còn lại giữ nguyên)
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Lỗi khi thêm sản phẩm!");
    }
  };

  // ... (phần còn lại giữ nguyên)
};

export default AdminPanel;

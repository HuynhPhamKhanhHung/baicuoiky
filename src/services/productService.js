import { db } from "../firebase/config";
import { sampleProducts } from "../data/products";

export const getAllProducts = async () => {
  if (!db) {
    console.log("📦 Sử dụng dữ liệu mẫu - Firebase không kết nối");
    return sampleProducts;
  }

  try {
    const { collection, getDocs, query, orderBy } = await import(
      "firebase/firestore"
    );

    // Thử cả 2 tên collection có thể có
    const collectionNames = ["San Pham", "sanpham", "products", "Products"];

    for (const collectionName of collectionNames) {
      try {
        const productsCollection = collection(db, collectionName);
        const q = query(productsCollection, orderBy("name"));
        const snapshot = await getDocs(q);

        const products = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (products.length > 0) {
          console.log(
            `✅ Lấy được ${products.length} sản phẩm từ collection "${collectionName}"`
          );
          return products;
        }
      } catch (error) {
        console.log(
          `❌ Collection "${collectionName}" không tồn tại hoặc lỗi:`,
          error.message
        );
      }
    }

    console.log("📦 Không tìm thấy collection nào, sử dụng dữ liệu mẫu");
    return sampleProducts;
  } catch (error) {
    console.error("❌ Lỗi Firebase:", error);
    return sampleProducts;
  }
};

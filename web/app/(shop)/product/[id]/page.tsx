"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Tạo danh sách sản phẩm mẫu khớp với dữ liệu hiển thị của bạn
const MOCK_PRODUCTS = [
  { id: "1", name: "Sản phẩm A", price: 500000, description: "Mô tả sản phẩm chi tiết ở đây..." },
  { id: "2", name: "Sản phẩm B", price: 750000, description: "Mô tả sản phẩm chi tiết ở đây..." },
  { id: "3", name: "Sản phẩm C", price: 300000, description: "Mô tả sản phẩm chi tiết ở đây..." },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    // Tìm sản phẩm dựa trên ID từ URL (localhost:3000/product/1)
    const foundProduct = MOCK_PRODUCTS.find((p) => p.id === params.id);
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      // Nếu không tìm thấy, lấy tạm sản phẩm mặc định để giao diện không bị trống
      setProduct({
        id: params.id || "1",
        name: "Tên sản phẩm",
        price: 500000,
        description: "Mô tả sản phẩm chi tiết ở đây...",
      });
    }
  }, [params.id]);

  // LOGIC CHÍNH: Xử lý khi bấm nút "Thêm vào giỏ hàng"
  const handleAddToCart = () => {
    if (!product) return;

    // 1. Lấy giỏ hàng hiện tại từ localStorage ra (nếu chưa có thì mặc định là mảng rỗng)
    const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");

    // 2. Kiểm tra xem sản phẩm này đã có trong giỏ hàng chưa
    const existingItemIndex = currentCart.findIndex((item: any) => item.id === product.id);

    if (existingItemIndex > -1) {
      // Nếu có rồi, tăng số lượng lên 1
      currentCart[existingItemIndex].quantity += 1;
    } else {
      // Nếu chưa có, thêm mới sản phẩm vào mảng kèm thuộc tính số lượng (quantity = 1)
      currentCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
    }

    // 3. Lưu mảng giỏ hàng mới ngược trở lại localStorage
    localStorage.setItem("cart", JSON.stringify(currentCart));

    // 4. Thông báo và tự động chuyển hướng người dùng sang trang Giỏ hàng để kiểm tra
    alert(`Đã thêm ${product.name} vào giỏ hàng thành công!`);
    router.push("/cart");
  };

  if (!product) return <div className="p-6">Đang tải sản phẩm...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 flex flex-col md:flex-row gap-8 items-center bg-white mt-6 rounded-xl">
      {/* Khối ảnh xám đại diện */}
      <div className="w-full md:w-1/2 aspect-square bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 font-medium">
        Ảnh sản phẩm
      </div>

      {/* Khối thông tin */}
      <div className="w-full md:w-1/2 space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
        <p className="text-2xl font-semibold text-red-500">{product.price.toLocaleString()}đ</p>
        <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
        
        {/* NÚT BẤM ĐÃ ĐƯỢC GẮN SỰ KIỆN */}
        <button
          onClick={handleAddToCart}
          className="w-full mt-4 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 active:scale-[0.98] transition-all"
        >
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
}
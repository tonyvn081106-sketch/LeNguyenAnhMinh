"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const router = useRouter();

  // 1. Đọc dữ liệu từ localStorage khi trang giỏ hàng được tải
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(savedCart);
  }, []);

  // 2. Hàm xử lý tăng/giảm số lượng sản phẩm
  const updateQuantity = (id: string, delta: number) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: newQty < 1 ? 1 : newQty };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // 3. Hàm xử lý xóa sản phẩm khỏi giỏ
  const removeItem = (id: string) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // 4. Tính tổng tiền của toàn bộ giỏ hàng
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white mt-6 rounded-xl border">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Giỏ hàng của bạn</h1>

      {cartItems.length === 0 ? (
        // Trạng thái trống (Nếu trong localStorage thực sự không có gì)
        <div className="text-center py-12 border border-dashed rounded-xl bg-gray-50">
          <p className="text-gray-500 mb-4">Danh sách sản phẩm trống...</p>
          <button 
            onClick={() => router.push("/products")}
            className="text-sm bg-black text-white px-4 py-2 rounded-lg"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        // Giao diện danh sách sản phẩm động lấy từ localStorage
        <div className="space-y-6">
          <div className="divide-y">
            {cartItems.map((item) => (
              <div key={item.id} className="py-4 flex justify-between items-center gap-4">
                {/* Thông tin sản phẩm */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                  <p className="text-red-500 font-medium text-sm">
                    {item.price.toLocaleString()}đ
                  </p>
                </div>

                {/* Bộ điều khiển số lượng [ - ]  Số lượng  [ + ] */}
                <div className="flex items-center border rounded-lg overflow-hidden bg-gray-50">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition text-gray-600 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-semibold text-gray-800 w-10 text-center">
                    {item.quantity}
                  </span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition text-gray-600 font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Giá tổng của sản phẩm & Nút xóa */}
                <div className="text-right min-w-[100px]">
                  <p className="font-bold text-gray-900">
                    {(item.price * item.quantity).toLocaleString()}đ
                  </p>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-xs text-red-500 hover:underline mt-1 block ml-auto"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Khối tổng kết tiền và nút thanh toán */}
          <div className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50 p-4 rounded-xl">
            <div>
              <span className="text-gray-500 text-sm">Tổng cộng:</span>
              <p className="text-2xl font-bold text-red-600">{totalPrice.toLocaleString()}đ</p>
            </div>
            
            <button
              onClick={() => router.push("/checkout")}
              className="w-full sm:w-auto bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition"
            >
              Tiến hành thanh toán
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
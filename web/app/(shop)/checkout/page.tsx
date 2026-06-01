"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [paymentMethod, setPaymentMethod] = useState("cod"); // 'cod' hoặc 'bank'
  
  // State quản lý thông tin khách hàng nhập
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    // Đọc giỏ hàng từ localStorage
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(savedCart);
    
    // Đọc thử xem có thông tin user mẫu đã đăng nhập không để tự điền (Optional)
    const allUsers = JSON.parse(localStorage.getItem("all_users") || "[]");
    if (allUsers.length > 0) {
      setCustomerInfo({
        name: allUsers[0].name || "",
        phone: allUsers[0].phone || "",
        address: "",
      });
    }
  }, []);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Xử lý khi bấm nút "Đặt hàng"
  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
      alert("Vui lòng điền đầy đủ thông tin giao hàng!");
      return;
    }

    if (cartItems.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      return;
    }

    // 1. Tạo đối tượng đơn hàng mới
    const newOrder = {
      id: Date.now(), // Dùng timestamp làm mã đơn hàng độc nhất
      date: new Date().toLocaleDateString("vi-VN"),
      items: cartItems,
      total: totalPrice,
      address: customerInfo.address,
      status: paymentMethod === "bank" ? "Chờ chuyển khoản" : "Đang xử lý",
    };

    // 2. Lưu đơn hàng vào danh sách đơn hàng trong localStorage
    const currentOrders = JSON.parse(localStorage.getItem("my_orders") || "[]");
    localStorage.setItem("my_orders", JSON.stringify([newOrder, ...currentOrders]));

    // 3. Xóa sạch giỏ hàng vì đã đặt hàng thành công
    localStorage.removeItem("cart");

    // 4. Nếu chọn chuyển khoản, hiển thị thông báo rồi chuyển trang
    if (paymentMethod === "bank") {
      alert("Đặt hàng thành công! Vui lòng quét mã QR hoặc chuyển khoản theo thông tin ở trang tiếp theo.");
    } else {
      alert("Đặt hàng thành công! Đơn hàng của bạn đang được xử lý.");
    }

    // Đưa người dùng về trang quản lý đơn hàng đã viết hôm trước
    router.push("/profile/orders");
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white mt-6 rounded-xl border">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">Thanh toán đơn hàng</h1>

      <form onSubmit={handleOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* BÊN TRÁI: THÔNG TIN GIAO HÀNG & PHƯƠNG THỨC THANH TOÁN (60%) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Khối 1: Thông tin người nhận */}
          <div className="bg-gray-50 p-5 rounded-xl border">
            <h2 className="text-xl font-semibold mb-4 text-gray-700 flex items-center gap-2">
              📍 Thông tin nhận hàng
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Họ và tên người nhận</label>
                <input
                  type="text"
                  required
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  className="mt-1 w-full border p-2.5 rounded-lg text-sm outline-none focus:border-black bg-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Số điện thoại</label>
                  <input
                    type="tel"
                    required
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="Ví dụ: 0909xxxxxx"
                    className="mt-1 w-full border p-2.5 rounded-lg text-sm outline-none focus:border-black bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Địa chỉ giao hàng</label>
                  <input
                    type="text"
                    required
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    placeholder="Số nhà, tên đường, quận/huyện..."
                    className="mt-1 w-full border p-2.5 rounded-lg text-sm outline-none focus:border-black bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Khối 2: Chọn phương thức thanh toán */}
          <div className="bg-gray-50 p-5 rounded-xl border">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              💰 Phương thức thanh toán
            </h2>
            <div className="space-y-3">
              
              {/* Lựa chọn 1: Tiền mặt COD */}
              <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition bg-white ${paymentMethod === 'cod' ? 'border-black bg-gray-50 ring-1 ring-black' : 'hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="w-4 h-4 accent-black"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Thanh toán khi nhận hàng (COD)</p>
                    <p className="text-xs text-gray-500">Trả tiền mặt khi Shipper giao hàng đến nơi</p>
                  </div>
                </div>
                <span className="text-xl">💵</span>
              </label>

              {/* Lựa chọn 2: Chuyển khoản ngân hàng */}
              <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition bg-white ${paymentMethod === 'bank' ? 'border-black bg-gray-50 ring-1 ring-black' : 'hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === "bank"}
                    onChange={() => setPaymentMethod("bank")}
                    className="w-4 h-4 accent-black"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Chuyển khoản qua App Ngân hàng</p>
                    <p className="text-xs text-gray-500">Quét mã QR hoặc chuyển khoản nhanh 24/7</p>
                  </div>
                </div>
                <span className="text-xl">💳</span>
              </label>

            </div>

            {/* Hiển thị box thông tin tài khoản giả lập nếu chọn ngân hàng */}
            {paymentMethod === "bank" && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800 space-y-1 animation-fade-in">
                <p className="font-bold">📋 Thông tin chuyển khoản mẫu:</p>
                <p>• Ngân hàng: **MB Bank (Ngân hàng Quân Đội)**</p>
                <p>• Số tài khoản: **0909XXXXXXXXX**</p>
                <p>• Chủ tài khoản: **LE NGUYEN ANH MINH**</p>
                <p>• Nội dung: **DH{Date.now().toString().slice(-6)}**</p>
              </div>
            )}
          </div>
        </div>

        {/* BÊN PHẢI: TÓM TẮT ĐƠN HÀNG (40% - Giữ cấu trúc giống hệt ảnh của bạn) */}
        <div className="lg:col-span-5">
          <div className="border p-6 rounded-xl bg-gray-50 sticky top-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">Đơn hàng của bạn</h2>
            
            <div className="divide-y divide-gray-200 max-h-64 overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.id} className="py-3 flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.name} <strong className="text-gray-900">x {item.quantity}</strong>
                  </span>
                  <span className="font-semibold text-gray-800">
                    {(item.price * item.quantity).toLocaleString()}đ
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-300 mt-4 pt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Tổng cộng:</span>
              <span className="text-2xl font-bold text-red-600">
                {totalPrice.toLocaleString()}đ
              </span>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition active:scale-[0.99]"
            >
              {paymentMethod === "bank" ? "Xác nhận & Xem thông tin CK" : "Đặt hàng ngay"}
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}
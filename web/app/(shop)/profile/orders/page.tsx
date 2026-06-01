"use client";
import { useEffect, useState } from "react";

// Danh sách các lý do hủy đơn giống các sàn TMĐT
const CANCEL_REASONS = [
  "Tôi muốn thay đổi địa chỉ nhận hàng.",
  "Tôi muốn thay đổi sản phẩm/màu sắc/kích thước.",
  "Tìm thấy giá rẻ hơn ở nơi khác.",
  "Tôi đổi ý, không muốn mua nữa.",
  "Thủ tục thanh toán quá rắc rối.",
  "Lý do khác (Nhập chi tiết bên dưới)."
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  
  // State quản lý việc đóng/mở Modal hủy đơn
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const [selectedReason, setSelectedReason] = useState("");
  const [otherReasonText, setOtherReasonText] = useState("");

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("my_orders") || "[]");
    savedOrders.sort((a: any, b: any) => b.id - a.id);
    setOrders(savedOrders);
  }, []);

  // 1. Khi bấm nút "Hủy đơn hàng" ngoài danh sách -> Mở Modal lên
  const openCancelModal = (orderId: number) => {
    setSelectedOrderId(orderId);
    setSelectedReason(CANCEL_REASONS[0]); // Mặc định chọn lý do đầu tiên
    setOtherReasonText("");
    setIsModalOpen(true);
  };

  // 2. Xử lý xác nhận hủy đơn từ trong Modal
  const handleConfirmCancel = () => {
    if (!selectedOrderId) return;

    // Chốt lý do cuối cùng
    const finalReason = selectedReason === "Lý do khác (Nhập chi tiết bên dưới)."
      ? `Khác: ${otherReasonText || "Không có lý do chi tiết"}`
      : selectedReason;

    // Cập nhật trạng thái và lưu thêm lý do vào đơn hàng
    const updatedOrders = orders.map((order) => {
      if (order.id === selectedOrderId) {
        return { 
          ...order, 
          status: "Đã hủy",
          cancelReason: finalReason // Lưu lại để sau này hiển thị nếu cần
        };
      }
      return order;
    });

    setOrders(updatedOrders);
    localStorage.setItem("my_orders", JSON.stringify(updatedOrders));
    
    // Đóng modal và reset state
    setIsModalOpen(false);
    setSelectedOrderId(null);
    alert(`Hủy đơn hàng thành công!\nLý do: ${finalReason}`);
  };

  return (
    <div className="relative">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Đơn hàng của tôi</h1>
      
      {orders.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 mb-2">Bạn chưa có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <div 
              key={order.id} 
              className="border p-5 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center shadow-sm bg-white gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-900">Mã đơn: #{order.id}</span>
                  <span className="text-xs text-gray-400">|</span>
                  <span className="text-sm text-gray-500">Ngày đặt: {order.date}</span>
                </div>
                
                <div className="text-sm text-gray-600 pt-1">
                  <span className="font-medium">Sản phẩm:</span>{" "}
                  {order.items?.map((item: any, idx: number) => (
                    <span key={idx}>
                      {item.name} (x{item.quantity}){idx < order.items.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </div>
                
                {/* Nếu đơn đã bị hủy, hiện luôn lý do hủy ra dưới mã đơn */}
                {order.status === "Đã hủy" && order.cancelReason && (
                  <p className="text-xs text-red-500 italic bg-red-50 p-2 rounded mt-1">
                    🚫 Lý do hủy: {order.cancelReason}
                  </p>
                )}
              </div>

              <div className="text-left md:text-right w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 flex md:flex-col justify-between items-center md:items-end gap-3">
                <div>
                  <p className="font-bold text-red-600 text-xl">
                    {order.total?.toLocaleString()}đ
                  </p>
                </div>
                
                <div className="flex md:flex-col items-center md:items-end gap-2">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${
                    order.status === "Đã hủy" 
                      ? "bg-red-50 text-red-600 border-red-200" 
                      : "bg-blue-50 text-blue-600 border-blue-200"
                  }`}>
                    {order.status || "Đang xử lý"}
                  </span>

                  {order.status !== "Đã hủy" && (
                    <button
                      onClick={() => openCancelModal(order.id)}
                      className="text-xs text-red-500 hover:text-red-700 hover:underline font-medium transition md:mt-1"
                    >
                      Hủy đơn hàng
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= MODAL BẢNG HỎI LÝ DO HỦY ĐƠN (SHOPEE STYLE) ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 m-4 border animate-scale-up">
            
            {/* Header Modal */}
            <div>
              <h3 className="text-xl font-bold text-gray-900">Lý do hủy đơn hàng</h3>
              <p className="text-xs text-gray-500 mt-1">
                Vui lòng chọn lý do hủy. Thao tác này sẽ áp dụng cho toàn bộ sản phẩm trong đơn.
              </p>
            </div>

            {/* Danh sách các Radio Options lý do */}
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {CANCEL_REASONS.map((reason, idx) => (
                <label 
                  key={idx} 
                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition text-sm ${
                    selectedReason === reason 
                      ? "border-black bg-gray-50 font-medium" 
                      : "hover:bg-gray-50 border-gray-200 text-gray-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="cancelReason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="mt-0.5 accent-black w-4 h-4"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </div>

            {/* Ô nhập text tự do nếu chọn "Lý do khác" */}
            {selectedReason === "Lý do khác (Nhập chi tiết bên dưới)." && (
              <textarea
                rows={3}
                value={otherReasonText}
                onChange={(e) => setOtherReasonText(e.target.value)}
                placeholder="Nhập lý do chi tiết của bạn tại đây..."
                className="w-full border p-3 text-sm rounded-xl outline-none focus:border-black resize-none bg-gray-50"
              />
            )}

            {/* Cụm nút bấm hành động */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold text-sm transition"
              >
                Không, giữ lại đơn
              </button>
              <button
                onClick={handleConfirmCancel}
                className="flex-1 bg-black hover:bg-gray-800 text-white py-3 rounded-xl font-semibold text-sm transition"
              >
                Xác nhận hủy
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
"use client";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  
  // State quản lý dữ liệu trong Form chỉnh sửa
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  // Đọc thông tin user từ localStorage khi trang được tải
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("is_logged_in") === "true";
    
    if (isLoggedIn) {
      const allUsers = JSON.parse(localStorage.getItem("all_users") || "[]");
      
      // Lấy tạm user đầu tiên trong mảng để test luồng logic Client
      if (allUsers.length > 0) {
        const currentUser = allUsers[0];
        setUser(currentUser);
        setFormData({
          name: currentUser.name || "Chưa cập nhật",
          phone: currentUser.phone || "Chưa cập nhật",
        });
      }
    }
  }, []);

  // Xử lý lưu thông tin mới ngược lại vào localStorage
  const handleSave = () => {
    const allUsers = JSON.parse(localStorage.getItem("all_users") || "[]");
    
    if (allUsers.length > 0) {
      // Cập nhật lại thông tin của chính user đó
      allUsers[0] = { ...allUsers[0], ...formData };
      localStorage.setItem("all_users", JSON.stringify(allUsers));
      setUser(allUsers[0]);
      setIsEditing(false);
      alert("Cập nhật thông tin thành công!");
    }
  };

  // Nếu chưa đăng nhập hoặc không tìm thấy dữ liệu
  if (!user) {
    return (
      <div className="bg-white p-6 rounded-xl border text-center text-gray-500">
        Vui lòng đăng nhập để xem thông tin cá nhân.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl border">
      <h1 className="text-2xl font-bold mb-4">Thông tin cá nhân</h1>
      
      <div className="space-y-4 max-w-sm">
        {/* Họ và tên */}
        <div>
          <label className="block text-sm font-medium text-gray-500">Họ và tên:</label>
          {isEditing ? (
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="mt-1 w-full border p-2 rounded-lg text-sm outline-none focus:border-black"
            />
          ) : (
            <p className="text-base font-semibold text-gray-800 mt-1">{user.name}</p>
          )}
        </div>

        {/* Email (Khóa không cho sửa vì là tài khoản định danh) */}
        <div>
          <label className="block text-sm font-medium text-gray-500">Email:</label>
          <p className="text-base text-gray-800 mt-1 bg-gray-50 p-2 rounded-lg border border-dashed">
            {user.email}
          </p>
        </div>

        {/* Số điện thoại */}
        <div>
          <label className="block text-sm font-medium text-gray-500">Số điện thoại:</label>
          {isEditing ? (
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="mt-1 w-full border p-2 rounded-lg text-sm outline-none focus:border-black"
            />
          ) : (
            <p className="text-base text-gray-800 mt-1">{user.phone}</p>
          )}
        </div>
      </div>

      {/* Cụm nút bấm logic */}
      <div className="mt-6 space-x-3">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition text-sm"
            >
              Lưu thay đổi
            </button>
            <button
              onClick={() => {
                setFormData({ name: user.name, phone: user.phone });
                setIsEditing(false);
              }}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition text-sm"
            >
              Hủy
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition text-sm"
          >
            Chỉnh sửa thông tin
          </button>
        )}
      </div>
    </div>
  );
}
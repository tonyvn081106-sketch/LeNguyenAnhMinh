"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("is_logged_in") === "true");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("is_logged_in");
    window.location.reload();
  };

  return (
    <header className="border-b p-4 flex justify-between items-center bg-white">
      <Link href="/" className="font-bold text-xl">MY SHOP</Link>
      <nav className="space-x-4">
        <Link href="/products">Sản phẩm</Link>
        <Link href="/cart">Giỏ hàng</Link>
        {isLoggedIn ? (
          <>
            <Link href="/profile" className="text-blue-600 font-bold">Tài khoản</Link>
            <button onClick={handleLogout} className="text-red-500">Đăng xuất</button>
          </>
        ) : (
          <Link href="/login" className="bg-black text-white px-4 py-2 rounded">Đăng nhập</Link>
        )}
      </nav>
    </header>
  );
}
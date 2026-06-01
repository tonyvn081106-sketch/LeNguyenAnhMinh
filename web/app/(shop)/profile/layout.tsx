// app/(shop)/profile/layout.tsx
import Link from 'next/link';

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container mx-auto p-6 flex gap-8">
      {/* Sidebar */}
      <aside className="w-64 border p-4 rounded-lg h-fit">
        <h2 className="font-bold text-lg mb-4">Tài khoản</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/profile" className="p-2 hover:bg-gray-100 rounded">
            Thông tin cá nhân
          </Link>
          <Link href="/profile/orders" className="p-2 hover:bg-gray-100 rounded">
            Đơn hàng của tôi
          </Link>
        </nav>
      </aside>
      
      {/* Content */}
      <main className="flex-1 bg-white p-6 rounded-lg border">
        {children}
      </main>
    </div>
  );
}
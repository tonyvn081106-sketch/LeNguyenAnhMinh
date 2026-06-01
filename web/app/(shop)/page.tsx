// app/(shop)/page.tsx
export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Banner */}
      <section className="bg-gray-800 text-white p-12 rounded-lg text-center">
        <h1 className="text-4xl font-bold">Chào mừng đến với MY SHOP</h1>
        <p className="mt-4">Khám phá các sản phẩm tuyệt vời của chúng tôi</p>
      </section>

      {/* Danh mục & Sản phẩm */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Sản phẩm nổi bật</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Giả lập 4 sản phẩm */}
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
              <div className="h-48 bg-gray-200 mb-4 rounded"></div>
              <h3 className="font-semibold">Sản phẩm {item}</h3>
              <p className="text-gray-600">500.000đ</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
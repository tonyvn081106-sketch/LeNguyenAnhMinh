// app/(shop)/products/page.tsx
import Link from 'next/link';

// Giả lập dữ liệu sản phẩm
const products = [
  { id: 1, name: "Sản phẩm A", price: "500.000đ", image: "https://via.placeholder.com/200" },
  { id: 2, name: "Sản phẩm B", price: "750.000đ", image: "https://via.placeholder.com/200" },
  { id: 3, name: "Sản phẩm C", price: "300.000đ", image: "https://via.placeholder.com/200" },
];

export default function ProductsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tất cả sản phẩm</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link href={`/product/${product.id}`} key={product.id} className="border p-4 rounded-lg hover:shadow-lg transition">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4 rounded" />
            <h2 className="font-semibold">{product.name}</h2>
            <p className="text-red-500 font-bold">{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/app/Type/Product.model";

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").trim();
  let products: Product[] = [];
  if (q.length > 0) {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?keyword=${encodeURIComponent(q)}`, { next: { revalidate: 60 } });
      const data = await res.json();
      products = Array.isArray(data?.data) ? data.data : [];
    } catch {
      products = [];
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Search results for &quot;{q}&quot;</h1>
      {q.length === 0 ? (
        <p className="text-gray-500">Type your query in the search bar.</p>
      ) : products.length === 0 ? (
        <p className="text-gray-500">No results found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <Link key={p._id} href={`/Products/${p._id}`} className="group border rounded-xl overflow-hidden hover:shadow-md transition">
              <div className="relative aspect-square">
                <Image src={p.imageCover} alt={p.title} fill className="object-cover" />
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold line-clamp-1">{p.title}</div>
                <div className="text-sm text-gray-500">{p.brand?.name}</div>
                <div className="mt-1 font-bold">{p.price} EGP</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}



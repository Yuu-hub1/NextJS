import Link from "next/link";
import { daftarProduk } from "@/lib/dataProduk";

export default function HalamanProduk() {
  return (
    <main className="min-h-screen p-8 bg-slate-50 text-slate-900">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Katalog Produk</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {daftarProduk.map((item) => (
            <div
              key={item.id}
              className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold mb-2">{item.nama}</h2>
                <p className="text-emerald-600 font-bold mb-4">{item.harga}</p>
              </div>

              {/* Mengarahkan ke route dinamis sesuai ID produk */}
              <Link
                href={`/produk/${item.id}`}
                className="inline-block text-center w-full py-2 px-4 bg-slate-900 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition"
              >
                Lihat Detail
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

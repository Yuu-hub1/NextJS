import Link from "next/link";
import { daftarProduk } from "@/lib/dataProduk";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const produk = daftarProduk.find((item) => item.id === id);

  if (!produk) {
    return {
      title: "Produk Tidak Ditemukan",
    };
  }

  return {
    title: produk.nama,
    description: produk.deskripsi,
  };
}

export default async function DetailProdukPage({ params }) {
  // 1. Tangkap parameter [id] dari URL
  const { id } = await params;

  // 2. Cari data produk yang ID-nya cocok dengan URL
  const produk = daftarProduk.find((item) => item.id === id);

  // 3. Tampilan jika ID di URL tidak ditemukan (misal /produk/999)
  if (!produk) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-slate-50 text-slate-900">
        <h1 className="text-2xl font-bold text-red-600 mb-2">Produk Tidak Ditemukan</h1>
        <p className="text-slate-600 mb-6">Produk dengan ID "{id}" tidak tersedia.</p>
        <Link href="/produk" className="px-4 py-2 bg-slate-900 text-white rounded-lg">
          ← Kembali ke Katalog
        </Link>
      </main>
    );
  }

  // 4. Tampilan jika produk ditemukan
  return (
    <main className="min-h-screen p-8 bg-slate-50 text-slate-900">
      <div className="max-w-2xl mx-auto bg-white p-8 border border-slate-200 rounded-2xl shadow-sm">
        <Link
          href="/produk"
          className="text-sm text-slate-500 hover:text-slate-900 mb-6 inline-block"
        >
          ← Kembali ke Katalog Produk
        </Link>

        <span className="block text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-1">
          ID Produk: {produk.id}
        </span>
        <h1 className="text-3xl font-bold mb-2">{produk.nama}</h1>
        <p className="text-2xl font-bold text-emerald-600 mb-6">{produk.harga}</p>
        
        <p className="text-slate-600 leading-relaxed border-t pt-4">
          {produk.deskripsi}
        </p>
      </div>
    </main>
  );
}

import Link from "next/link";

export default function LandingLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-slate-900 text-white p-4 flex justify-between">
        <span className="font-bold">BrandKu</span>
        <Link href="/about" className="text-sky-400">Ke Halaman Kontak</Link>
      </nav>

      <main className="flex-grow">{children}</main>

      <footer className="bg-slate-100 p-4 text-center">Footer Landing Page</footer>
    </div>
  );
}

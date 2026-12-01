export const metadata = {
    title: "Tentang Kami",
    description: "Mengenal cerita di balik biji kopi pilihan terbaik kami.",
  };
export default function AboutPage() {
  return (
    <main className="min-h-screen p-8 bg-gray-50 text-gray-900">
      <h1 className="text-3xl font-bold mb-4">Tentang Kami</h1>
      <p className="text-gray-600 max-w-xl">
        Ini adalah halaman kedua yang dibuat menggunakan konvensi page.jsx di Next.js App Router.
      </p>
    </main>
  );
}

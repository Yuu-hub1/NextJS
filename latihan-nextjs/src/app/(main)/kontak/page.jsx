export const metadata = {
  title: "Hubungi Kami",
  description: "Hubungi Kami.",
};

export default function Kontak() {
  return (
    <main className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-slate-900">
      <h1 className="text-2xl font-bold mb-1">Hubungi Kami</h1>
      <p className="text-sm text-slate-500 mb-6">
        Silakan tinggalkan pesan melalui form di bawah ini.
      </p>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Nama Lengkap
          </label>
          <input
            type="text"
            placeholder="Masukkan nama Anda"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="nama@email.com"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Pesan
          </label>
          <textarea
            rows="4"
            placeholder="Tulis pesan Anda..."
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <button
          type="button"
          className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition cursor-pointer"
        >
          Kirim Pesan
        </button>
      </form>
    </main>
  );
}

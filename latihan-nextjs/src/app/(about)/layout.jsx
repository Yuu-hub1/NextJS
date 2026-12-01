import Link from "next/link";

export default function AboutLayout({ children }) {
  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md mb-4">
        <Link href="/" className="text-sm text-emerald-700 underline">
          ← Balekk
        </Link>
      </div>
      
      {children}
    </div>
  );
}

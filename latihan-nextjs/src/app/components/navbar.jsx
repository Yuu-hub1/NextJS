"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
    const pathname = usePathname();

    return (
        <>
            <nav className="flex gap-6 p-4 bg-slate-900 text-white">
              <Link
                href="/"
                className={` hover:text-gray-400 transition-all ${pathname === "/" ? "text-sky-400 font-bold" : "text-white"}`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={` hover:text-gray-400 transition-all ${pathname === "/about" ? "text-sky-400 font-bold" : "text-white"}`}
                replace
              >
                About
              </Link>
              <Link
                href="/produk"
                className={` hover:text-gray-400 transition-all ${pathname.startsWith("/produk") ? "text-sky-400 font-bold" : "text-white"}`}
              >
                Produk
              </Link>
              <Link
                href="/kontak"
                className={` hover:text-gray-400 transition-all ${pathname === "/kontak" ? "text-sky-400 font-bold" : "text-white"}`}
              >
                Kontak
              </Link>
            </nav>
        </>
    )
}
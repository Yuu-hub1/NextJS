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
                className={pathname === "/" ? "text-sky-400 font-bold" : "text-white"}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={pathname === "/about" ? "text-sky-400 font-bold" : "text-white"}
              >
                About
              </Link>
              <Link
                href="/produk"
                className={pathname === "/produk" ? "text-sky-400 font-bold" : "text-white"}
              >
                Produk
              </Link>
              <Link
                href="/kontak"
                className={pathname === "/kontak" ? "text-sky-400 font-bold" : "text-white"}
              >
                Kontak
              </Link>
            </nav>
        </>
    )
}
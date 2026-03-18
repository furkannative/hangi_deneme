"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: "dashboard", label: "Dashboard", href: "/dashboard" },
    { id: "projelerim", label: "Projelerim", href: "/projelerim" },
    { id: "belgeler", label: "Belgeler", href: "/belgeler" },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-5 md:px-8 flex items-center justify-between h-[52px]">

        {/* ── Logo ── */}
        <Link href="/dashboard" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center shadow-sm shadow-orange-200">
            <span className="text-white font-extrabold text-sm">H</span>
          </div>
          <span className="font-bold text-gray-900 text-sm">Hangi Vize Asistan</span>
        </Link>

        {/* ── Nav Links – Desktop ── */}
        <div className="hidden md:flex items-center">
          {navItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard" || pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative px-4 h-[52px] flex items-center text-sm font-medium transition-colors ${
                  isActive ? "text-orange-500" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-orange-500 rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* ── Right Side ── */}
        <div className="flex items-center gap-3">
          {/* Bildirim zili */}
          <button className="relative text-gray-400 hover:text-gray-600 transition-colors p-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </button>

          {/* Kullanıcı Bilgisi */}
          <div className="hidden sm:flex items-center gap-2 cursor-pointer group">
            <div className="text-right">
              <p className="text-xs font-semibold text-gray-800 leading-none">Can Yılmaz</p>
              <p className="text-[10px] text-orange-500 font-medium mt-0.5">Premium Üye</p>
            </div>
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm shadow-orange-200 group-hover:bg-orange-600 transition-colors">
              C
            </div>
          </div>

          {/* Mobil avatar */}
          <div className="sm:hidden w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
            C
          </div>

          {/* Mobil hamburger */}
          <button
            className="md:hidden w-8 h-8 flex items-center justify-center text-gray-500"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobil menü */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-5 py-3 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

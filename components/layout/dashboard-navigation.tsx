"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const items = [
  { href: "/dashboard", label: "Tổng quan" },
  { href: "/cv", label: "Phân tích CV" },
  { href: "/career", label: "Lộ trình nghề nghiệp" },
  { href: "/interview", label: "Phỏng vấn AI" },
  { href: "/profile", label: "Hồ sơ" },
] as const;

export function DashboardNavigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function isActive(href: string) {
    return href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <nav aria-label="Điều hướng chính" className="relative min-w-0 flex-1 md:overflow-visible">
      <button
        aria-controls="dashboard-mobile-menu"
        aria-expanded={isMenuOpen}
        className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 md:hidden"
        onClick={() => setIsMenuOpen((open) => !open)}
        type="button"
      >
        <span>{items.find((item) => isActive(item.href))?.label ?? "Menu"}</span>
        <svg aria-hidden="true" className={`h-4 w-4 transition-transform ${isMenuOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24">
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </svg>
      </button>
      <ul className="hidden min-w-max items-center gap-1 md:flex">
        {items.map((item) => {
          const active = isActive(item.href);

          return (
            <li key={item.href}>
              <Link
                aria-current={active ? "page" : undefined}
                className={`block rounded-xl px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
                href={item.href}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <ul id="dashboard-mobile-menu" className={`${isMenuOpen ? "block" : "hidden"} absolute left-0 right-0 top-full z-50 mt-2 space-y-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg md:hidden`}>
          {items.map((item) => {
            const active = isActive(item.href);

            return (
              <li key={item.href}>
                <Link
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-violet-50 text-violet-700"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        setError("Không thể đăng xuất. Vui lòng thử lại.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      setError("Không thể kết nối máy chủ để đăng xuất.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        aria-label={isSubmitting ? "Đang đăng xuất" : "Đăng xuất"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-wait disabled:opacity-60"
        disabled={isSubmitting}
        onClick={handleLogout}
        title={isSubmitting ? "Đang đăng xuất" : "Đăng xuất"}
        type="button"
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
          <path d="M10 17l5-5-5-5M15 12H3m9-7h5a2 2 0 012 2v10a2 2 0 01-2 2h-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </svg>
      </button>
      {error && <span className="max-w-48 text-right text-xs text-red-700" role="alert">{error}</span>}
    </div>
  );
}

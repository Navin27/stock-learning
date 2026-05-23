"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useThemeStore } from "@/stores/theme-store";

const nav = [
  { href: "/courses", label: "Courses" },
  { href: "/tools", label: "Tools" },
  { href: "/dashboard", label: "Dashboard", auth: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);
  const logout = useAuthStore((s) => s.logout);
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-surface/90 backdrop-blur-md dark:border-slate-800/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-sm text-accent">
            SL
          </span>
          <span className="hidden sm:inline">StockLearn</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
          {nav.map((item) => {
            if (item.auth && !user) return null;
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 transition hover:bg-surface-muted hover:text-slate-900 dark:hover:text-white ${
                  active ? "bg-surface-muted text-slate-900 dark:text-white" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          {user?.role === "admin" && (
            <Link
              href="/admin"
              className={`rounded-md px-3 py-2 transition hover:bg-surface-muted ${
                pathname.startsWith("/admin") ? "bg-surface-muted" : ""
              }`}
            >
              Admin
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden rounded-lg border border-slate-200 p-0.5 dark:border-slate-700 sm:flex">
            {(["light", "dark", "system"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={`rounded-md px-2 py-1 text-xs capitalize ${
                  theme === t ? "bg-accent text-white" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {loading ? (
            <span className="text-xs text-slate-400">…</span>
          ) : user ? (
            <button
              type="button"
              onClick={() => logout().then(() => (window.location.href = "/"))}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium dark:border-slate-600"
            >
              Log out
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-accent-dim"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

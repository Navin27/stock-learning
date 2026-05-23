import { SiteHeader } from "@/components/layout/site-header";
import Link from "next/link";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-800">
        <p className="mx-auto max-w-xl">
          Educational content only — not investment advice. Markets involve risk.
        </p>
        <div className="mt-3 flex justify-center gap-4">
          <Link href="/courses" className="hover:text-accent">
            Catalog
          </Link>
          <Link href="/tools/pnl" className="hover:text-accent">
            P&amp;L tool
          </Link>
        </div>
      </footer>
    </div>
  );
}

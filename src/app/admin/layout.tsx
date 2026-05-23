import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

/**
 * Admin segment: role checked server-side (middleware only enforces login).
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "admin") redirect("/dashboard");
  return <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</div>;
}

import { connectDB } from "@/lib/db";

export const dynamic = "force-dynamic";
import { Course } from "@/models/Course";
import { User } from "@/models/User";

export default async function AdminHomePage() {
  await connectDB();
  const [courseCount, userCount] = await Promise.all([Course.countDocuments(), User.countDocuments()]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin console</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Manage catalog and users. Course authoring APIs live under{" "}
        <code className="rounded bg-surface-muted px-1 py-0.5 text-xs">/api/admin/*</code> — wire forms here as
        needed.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
          <p className="text-xs uppercase text-slate-500">Courses</p>
          <p className="mt-1 text-2xl font-semibold">{courseCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
          <p className="text-xs uppercase text-slate-500">Users</p>
          <p className="mt-1 text-2xl font-semibold">{userCount}</p>
        </div>
      </div>
    </div>
  );
}

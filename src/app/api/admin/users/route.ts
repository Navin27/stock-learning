import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { User } from "@/models/User";
import { jsonError, jsonOk } from "@/lib/api-response";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") return jsonError("Forbidden", 403);

  await connectDB();
  const users = await User.find()
    .select("email name role createdAt")
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  return jsonOk({
    users: users.map((u) => ({
      id: u._id.toString(),
      email: u.email,
      name: u.name,
      role: u.role,
      createdAt: u.createdAt,
    })),
  });
}

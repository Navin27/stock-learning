import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { User } from "@/models/User";
import { jsonError, jsonOk } from "@/lib/api-response";

export async function GET() {
  const session = await getSession();
  if (!session) return jsonError("Unauthorized", 401);

  await connectDB();
  const user = await User.findById(session.sub).lean();
  if (!user) return jsonError("User not found", 404);

  return jsonOk({
    user: {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
}

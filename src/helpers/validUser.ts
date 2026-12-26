import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function requireAdministrator() {
  const currentUser = await getCurrentUser();
  if (!currentUser) return null;

  await connectDB();
  return User.findById(currentUser.userId).select("role").lean();
}

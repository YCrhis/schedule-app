import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";

type Params = {
  params: Promise<{ id: string }>;
};

async function requireAdministrator() {
  const currentUser = await getCurrentUser();
  console.log(currentUser);
  if (!currentUser) return null;

  await connectDB();
  return User.findById(currentUser.userId).select("role").lean();
}

export async function GET(_request: NextRequest, { params }: Params) {
  try {
    await connectDB();
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: "Invalid user ID" }, { status: 400 });
    }

    const user = await User.findById(id).select("-password").lean();
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    console.error("GET_USER_ERROR:", error);
    return NextResponse.json({ success: false, message: "Error retrieving user" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    const administrator = await requireAdministrator();
    if (!administrator) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }
    if (administrator.role !== "administrator") {
      return NextResponse.json({ success: false, message: "Administrator access required" }, { status: 403 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: "Invalid user ID" }, { status: 400 });
    }

    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "User deleted" });
  } catch (error) {
    console.error("DELETE_USER_ERROR:", error);
    return NextResponse.json({ success: false, message: "Error deleting user" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const administrator = await requireAdministrator();
    if (!administrator) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }
    if (administrator.role !== "administrator") {
      return NextResponse.json({ success: false, message: "Administrator access required" }, { status: 403 });
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: "Invalid user ID" }, { status: 400 });
    }

    const body = await request.json();
    const updates: Record<string, unknown> = {};

    if (typeof body.name === "string") updates.name = body.name.trim();
    if (typeof body.email === "string") updates.email = body.email.trim();
    if (body.role === "administrator" || body.role === "normal") updates.role = body.role;
    if (typeof body.isActive === "boolean") updates.isActive = body.isActive;

    if (typeof body.password === "string" && body.password.trim()) {
      updates.password = body.password;
    }

    const user = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error: unknown) {
    console.error("UPDATE_USER_ERROR:", error);
    const message = error instanceof Error ? error.message : "Error updating user";
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}

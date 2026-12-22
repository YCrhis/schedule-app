import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    await connectDB();

    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      data: users,
      total: users.length,
    });

  } catch (error) {
    console.error("GET_USERS_ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error retrieving users",
      },
      { status: 500 }
    );
  }
}
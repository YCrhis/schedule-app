import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import Schedule from "@/models/Schedule";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid schedule ID" },
        { status: 400 }
      );
    }

    const schedule = await Schedule.findById(id).lean().populate("service", "name");

    if (!schedule) {
      return NextResponse.json(
        { error: "Schedule not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { data: schedule },
      { status: 200 }
    );

  } catch (error) {
    console.error("GET_SCHEDULE_ERROR:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
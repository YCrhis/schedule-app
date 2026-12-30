import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import Schedule from "@/models/Schedule";
import connectDB from "@/lib/db/mongodb";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import type { ScheduleForm } from "@/types/schedules";
import {
  APPOINTMENT_TIME_ERROR,
  isAppointmentWithinBusinessHours,
} from "@/helpers/appointmentTime";
import {
  GUEST_PASSWORD_ERROR,
  isValidGuestPassword,
} from "@/helpers/appointmentAccess";
import bcrypt from "bcryptjs";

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
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, requiresPassword: true },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid schedule ID" },
        { status: 400 }
      );
    }

    await connectDB();
    const schedule = await Schedule.findById(id)
      .select("+accessPasswordHash")
      .populate("service", "name")
      .lean();

    if (!schedule) {
      return NextResponse.json(
        { error: "Schedule not found" },
        { status: 404 }
      );
    }

    const { accessPasswordHash, ...appointment } = schedule;

    return NextResponse.json({
      data: {
        ...appointment,
        hasAccessPassword: Boolean(accessPasswordHash),
      },
    });

  } catch (error) {
    console.error("GET_SCHEDULE_ERROR:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid schedule ID" },
        { status: 400 }
      );
    }

    const payload: unknown = await req.json();
    if (
      !payload ||
      typeof payload !== "object" ||
      Array.isArray(payload) ||
      !("password" in payload) ||
      typeof payload.password !== "string" ||
      payload.password.length === 0 ||
      Buffer.byteLength(payload.password, "utf8") > 72
    ) {
      return NextResponse.json(
        { success: false, message: "A valid password is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const schedule = await Schedule.findById(id)
      .select("+accessPasswordHash")
      .populate("service", "name");

    if (
      !schedule?.accessPasswordHash ||
      !(await bcrypt.compare(payload.password, schedule.accessPasswordHash))
    ) {
      return NextResponse.json(
        { success: false, message: "Incorrect password" },
        { status: 401 }
      );
    }

    const appointment = schedule.toObject();
    delete appointment.accessPasswordHash;

    return NextResponse.json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    console.error("POST_APPOINTMENT_ACCESS_ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Could not verify the appointment password" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
    if (!mongoose.Types.ObjectId.isValid(user.userId)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid schedule ID" },
        { status: 400 }
      );
    }

    const payload: unknown = await req.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json(
        { success: false, message: "Invalid schedule details" },
        { status: 400 }
      );
    }

    const body = payload as Partial<ScheduleForm>;
    const validStatuses = ["pending", "confirmed", "cancelled", "completed"];

    if (
      typeof body.title !== "string" ||
      typeof body.description !== "string" ||
      typeof body.startAt !== "string" ||
      typeof body.endAt !== "string" ||
      typeof body.service !== "string" ||
      typeof body.location !== "string" ||
      (body.accessPassword !== undefined &&
        typeof body.accessPassword !== "string") ||
      !validStatuses.includes(body.status ?? "")
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid schedule details" },
        { status: 400 }
      );
    }

    if (
      body.accessPassword !== undefined &&
      !isValidGuestPassword(body.accessPassword)
    ) {
      return NextResponse.json(
        { success: false, message: GUEST_PASSWORD_ERROR },
        { status: 400 }
      );
    }

    const startDate = new Date(body.startAt);
    const endDate = new Date(body.endAt);
    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid schedule dates" },
        { status: 400 }
      );
    }

    if (!isAppointmentWithinBusinessHours(startDate, endDate)) {
      return NextResponse.json(
        { success: false, message: APPOINTMENT_TIME_ERROR },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(body.service)) {
      return NextResponse.json(
        { success: false, message: "A valid service is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const userId = new mongoose.Types.ObjectId(user.userId);
    const scheduleId = new mongoose.Types.ObjectId(id);
    const existingSchedule = await Schedule.findOne({
      _id: scheduleId,
      userId,
    }).select("_id");

    if (!existingSchedule) {
      return NextResponse.json(
        { success: false, message: "Schedule not found" },
        { status: 404 }
      );
    }

    const overlappingSchedule = await Schedule.findOne({
      _id: { $ne: scheduleId },
      startAt: { $lt: endDate },
      endAt: { $gt: startDate },
      status: { $in: ["pending", "confirmed"] },
    });

    if (overlappingSchedule) {
      return NextResponse.json(
        { success: false, message: "Sorry, this time slot is already occupied" },
        { status: 409 }
      );
    }

    const update: Record<string, unknown> = {
      title: body.title.trim(),
      description: body.description.trim(),
      startAt: startDate,
      endAt: endDate,
      status: body.status,
      service: body.service,
      location: body.location.trim(),
    };
    if (body.accessPassword) {
      update.accessPasswordHash = await bcrypt.hash(body.accessPassword, 12);
    }

    const schedule = await Schedule.findOneAndUpdate(
      { _id: scheduleId, userId },
      update,
      { new: true, runValidators: true }
    ).populate("service", "name");

    if (!schedule) {
      return NextResponse.json(
        { success: false, message: "Schedule not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Appointment updated successfully",
      data: schedule,
    });
  } catch (error) {
    console.error("PUT_SCHEDULE_ERROR:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred while updating the appointment" },
      { status: 500 }
    );
  }
}
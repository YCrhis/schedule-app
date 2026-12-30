
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import connectDB from "@/lib/db/mongodb";
import Schedule from "@/models/Schedule";
import { ScheduleForm } from "@/types/schedules";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";
import {
    APPOINTMENT_TIME_ERROR,
    isAppointmentWithinBusinessHours,
} from "@/helpers/appointmentTime";
import {
    GUEST_PASSWORD_ERROR,
    isValidGuestPassword,
} from "@/helpers/appointmentAccess";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const body: ScheduleForm = await req.json();

        const {
            description,
            endAt,
            location,
            service,
            startAt,
            status,
            title,
            clientName,
            accessPassword,
        } = body;

        if (
            typeof accessPassword !== "string" ||
            !isValidGuestPassword(accessPassword)
        ) {
            return NextResponse.json(
                { success: false, message: GUEST_PASSWORD_ERROR },
                { status: 400 }
            );
        }

        // Required fields validation
        if (!startAt || !endAt || !status) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Missing required fields",
                },
                { status: 400 }
            );
        }

        // Date validation
        const startDate = new Date(startAt);
        const endDate = new Date(endAt);

        if (
            isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime()) ||
            endDate <= startDate
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid schedule dates",
                },
                { status: 400 }
            );
        }

        if (!isAppointmentWithinBusinessHours(startDate, endDate)) {
            return NextResponse.json(
                {
                    success: false,
                    message: APPOINTMENT_TIME_ERROR,
                },
                { status: 400 }
            );
        }

        // VALIDATION OF DATE

        const overlappingSchedule = await Schedule.findOne({
            startAt: { $lt: endDate },
            endAt: { $gt: startDate },
            status: { $in: ["pending", "confirmed"] },
        });

        if (overlappingSchedule) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Sorry, This time slot is already occupied",
                },
                { status: 409 }
            );
        }


        // getting user id

        const user = await getCurrentUser();
        const accessPasswordHash = await bcrypt.hash(accessPassword, 12);

        const schedule = await Schedule.create({
            description,
            endAt: endDate,
            location,
            service,
            startAt: startDate,
            status,
            title,
            clientName,
            userId: new mongoose.Types.ObjectId(user?.userId),
            accessPasswordHash,
        });
        const scheduleData = schedule.toObject();
        delete scheduleData.accessPasswordHash;

        return NextResponse.json(
            {
                success: true,
                message: "Schedule created successfully",
                data: scheduleData,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("POST /api/schedules error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "An error occurred while creating the schedule",
            },
            { status: 500 }
        );
    }
}

export async function GET(req: NextRequest) {
    try {
        const user = await getCurrentUser();

        if (!user) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        // Get URL parameters
        const searchParams = req.nextUrl.searchParams;

        const date = searchParams.get("date");
        const timeStart = searchParams.get("timeStart");
        const timeEnd = searchParams.get("timeEnd");
        const status = searchParams.get("status");
        const visibility = searchParams.get("visibility");

        await connectDB();

        // Build dynamic query
        const query: Record<string, unknown> = {
           // userId: user.userId,
        };

        if (status) query.status = status;

        if (visibility) query.visibility = visibility;

        // Search appointments for a specific day
        if (date) {
            const startOfDay = new Date(`${date}T00:00:00.000`);
            const endOfDay = new Date(`${date}T23:59:59.999`);

            query.startAt = {
                $gte: startOfDay,
                $lte: endOfDay,
            };
        }

        // Search appointments within a time range
        if (timeStart && timeEnd) {
            query.startAt = {
                $gte: new Date(timeStart),
                $lte: new Date(timeEnd),
            };
        }

        const appointments = await Schedule.find(query)
            .select("_id startAt endAt title service status")
            .populate("service", "name")
            .sort({ startAt: 1 })
            .lean();

        return NextResponse.json(
            {
                success: true,
                data: appointments,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("GET appointments error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Internal server error",
            },
            { status: 500 }
        );
    }
}

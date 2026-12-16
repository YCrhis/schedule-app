
import { getCurrentUser } from "@/lib/auth/getCurrentUser";
import connectDB from "@/lib/db/mongodb";
import Schedule from "@/models/Schedule";
import { ScheduleForm } from "@/types/schedules";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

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
        } = body;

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

        // getting user id

        const user = await getCurrentUser();

        const schedule = await Schedule.create({
            description,
            endAt: endDate,
            location,
            service,
            startAt: startDate,
            status,
            title,
            userId:  new mongoose.Types.ObjectId(user?.userId),
        });

        return NextResponse.json(
            {
                success: true,
                message: "Schedule created successfully",
                data: schedule,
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

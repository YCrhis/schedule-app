import connectDB from "@/lib/mongodb";
import Service from "@/models/Service";
import { RegisterService } from "@/types/Service";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, description, isActive }: RegisterService = body;

        await connectDB();

        const newService = await Service.create({
            name,
            description,
            isActive: isActive ?? true
        });

        return NextResponse.json({
            success: true,
            data: newService,
            message: "Service created successfully"
        });
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Error creating service",
            },
            { status: 500 }
        );
    }
}

export async function GET(req: Request) {
    try {
        const services = await Service.find().sort({ createdAt: -1 }).lean();

        return NextResponse.json({
            success: true,
            data: services,
            total: services.length,
        });
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Error getting services",
            },
            { status: 500 }
        );
    }
}
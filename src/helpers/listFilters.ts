import { OtherSchedule } from "@/types/schedules";

type AppointmentFilters = {
    date?: string;
    timeStart?: string;
    timeEnd?: string;
    status?: string;
    visibility?: string;
};

type AppointmentResponse = {
    success: boolean;
    data: OtherSchedule[];
};

export async function getAppointments(
    filters?: AppointmentFilters
): Promise<AppointmentResponse> {
    const params = new URLSearchParams();

    Object.entries(filters ?? {}).forEach(([key, value]) => {
        if (value) params.append(key, value);
    });

    const response = await fetch(
        `/api/appointment?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch appointments");
    }

    const result: AppointmentResponse = await response.json();
    return result;
}
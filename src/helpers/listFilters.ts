type AppointmentFilters = {
    date?: string;
    timeStart?: string;
    timeEnd?: string;
    status?: string;
    visibility?: string;
};

export async function getAppointments(
    filters?: AppointmentFilters
) {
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

    return response.json();
}
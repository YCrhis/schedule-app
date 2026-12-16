import { ScheduleStatus } from "@/types/schedules";
import { Clock3 } from "lucide-react";

interface Props {
    title: string;
    startAt: string;
    status: ScheduleStatus
}

export default function SimpleAppointment({ title, startAt, status }: Props) {
    return (
        <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
            <div className="h-10 w-1 rounded-full bg-indigo-300" />
            <div className="flex-1">
                <p className="text-sm font-medium">{title}</p>
                <p className="mt-1 text-xs text-white/60">
                    <Clock3 size={11} className="mr-1 inline" />
                    {startAt}
                </p>
            </div>
            <span className="rounded-full bg-blue-400/20 px-2 py-1 text-[10px] text-blue-200">
                {status}
            </span>
        </div>
    )
}
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { formatTime } from "@/helpers/dateFormats";
import { Schedule } from "@/types/schedules";

interface ScheduleCardProps {
  schedule: Schedule;
}

const statusStyles = {
  pending:
    "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  confirmed:
    "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  completed:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  cancelled:
    "bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

export function ScheduleCard({ schedule }: ScheduleCardProps) {
  const serviceLabel =
    typeof schedule.service === "string"
      ? schedule.service
      : schedule.service?.name;

  return (
    <Link
      href={`/in/appointments/${schedule._id}`}
      className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition hover:border-violet-300 hover:bg-muted/40 dark:hover:border-violet-500/40"
      aria-label={`View appointment: ${schedule.title}`}
    >
      <div className="flex min-w-[92px] flex-col items-center rounded-lg bg-violet-500/[0.07] px-3 py-2 text-center">
        <Clock3 className="mb-1 h-4 w-4 text-violet-600 dark:text-violet-400" />
        <span className="text-xs font-semibold text-foreground">
          {formatTime(schedule.startAt)}
        </span>
        <span className="text-[11px] text-muted-foreground">
          {formatTime(schedule.endAt)}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {schedule.title}
        </p>
        <p className="mt-1 truncate text-xs text-muted-foreground">
          {serviceLabel ||
            ("location" in schedule ? schedule.location : undefined) ||
            "Appointment"}
        </p>
      </div>

      <span
        className={`hidden shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize sm:inline-flex ${statusStyles[schedule.status]}`}
      >
        {schedule.status}
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-violet-600 dark:group-hover:text-violet-400" />
    </Link>
  );
}

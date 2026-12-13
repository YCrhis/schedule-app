
import { Schedule } from "@/types/schedules";
import { Clock3, MapPin } from "lucide-react";

interface ScheduleCardProps {
  schedule: Schedule;
}

const statusStyles = {
  pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  confirmed: "bg-green-500/10 text-green-600 dark:text-green-400",
  cancelled: "bg-red-500/10 text-red-600 dark:text-red-400",
  completed: "bg-gray-500/10 text-gray-500",
};

const statusLabels = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

function formatTime(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/Lima",
  }).format(new Date(date));
}

export function ScheduleCard({ schedule }: ScheduleCardProps) {
  const isMine = schedule.visibility === "mine";

  return (
    <article
      className={`
        relative flex gap-4 rounded-xl border p-4
        transition-colors
        ${isMine
          ? "border-purple-200 bg-purple-50/50 dark:border-purple-900 dark:bg-purple-950/20"
          : "border-border bg-card"
        }
      `}
    >
      {/* Timeline indicator */}
      <div className="flex flex-col items-center">
        <div
          className={`mt-1 h-3 w-3 rounded-full ${
            isMine ? "bg-purple-600" : "bg-gray-400"
          }`}
        />
        <div className="mt-2 h-full w-px bg-border" />
      </div>

      <div className="min-w-0 flex-1 space-y-3">
        {/* Time */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Clock3 className="h-4 w-4 text-muted-foreground" />

            <span>
              {formatTime(schedule.startAt)} -{" "}
              {formatTime(schedule.endAt)}
            </span>
          </div>

          {isMine ? (
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                statusStyles[schedule.status]
              }`}
            >
              {statusLabels[schedule.status]}
            </span>
          ) : (
            <span className="rounded-full bg-gray-500/10 px-2.5 py-1 text-xs text-muted-foreground">
              Reserved
            </span>
          )}
        </div>

        {/* Personal information */}
        {isMine ? (
          <>
            <div>
              <h3 className="font-semibold text-foreground">
                {schedule.title}
              </h3>

              {schedule.description && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {schedule.description}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              {schedule.service && (
                <span>{schedule.service}</span>
              )}

              {schedule.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {schedule.location}
                </span>
              )}
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            This time slot is reserved.
          </p>
        )}
      </div>
    </article>
  );
}

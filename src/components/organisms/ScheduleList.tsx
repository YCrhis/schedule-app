
import { Schedule } from "@/types/schedules";
import { CalendarDays, Plus } from "lucide-react";
import { ScheduleCard } from "../molecules/ScheduleCard";
import { useMemo } from "react";

interface ScheduleListProps {
  schedules: Schedule[];
  onNewAppointment?: () => void;
}

const dateKeyFormatter = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/Lima",
});

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "America/Lima",
  }).format(new Date(date));
}

export function ScheduleList({
  schedules,
  onNewAppointment,
}: ScheduleListProps) {
  const groups = useMemo(() => {
    const sortedSchedules = [...schedules].sort(
      (a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime()
    );
    const grouped = new Map<string, Schedule[]>();

    for (const schedule of sortedSchedules) {
      const key = dateKeyFormatter.format(new Date(schedule.startAt));
      const group = grouped.get(key) ?? [];
      group.push(schedule);
      grouped.set(key, group);
    }

    return [...grouped.values()];
  }, [schedules]);

  if (!schedules.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-12 text-center">
        <CalendarDays className="mb-3 h-8 w-8 text-muted-foreground" />
        <h3 className="font-semibold text-foreground">No appointments found</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          There are no appointments to show in this list.
        </p>
        {onNewAppointment && (
          <button
            type="button"
            onClick={onNewAppointment}
            className="mt-5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-0.5 hover:shadow-purple-500/30"
          >
            <Plus className="h-4 w-4" />
            New appointment
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-purple-500/[0.06] via-indigo-500/[0.04] to-blue-500/[0.06] p-4 sm:p-5">
        <div>
          <h2 className="font-semibold text-foreground">Appointments</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {schedules.length} appointments
          </p>
        </div>
        {onNewAppointment && (
          <button
            type="button"
            onClick={onNewAppointment}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-0.5 hover:shadow-purple-500/30"
          >
            <Plus className="h-4 w-4" />
            New appointment
          </button>
        )}
      </div>

      <div className="space-y-6 p-4 sm:p-5">
        {groups.map((items) => (
          <section key={dateKeyFormatter.format(new Date(items[0].startAt))} className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              {formatDate(items[0].startAt)}
            </h3>
            <div className="space-y-3">
              {items.map((schedule) => (
                <ScheduleCard key={schedule._id} schedule={schedule} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

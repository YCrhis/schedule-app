
import { Schedule } from "@/types/schedules";
import { CalendarDays } from "lucide-react";
import { ScheduleCard } from "../molecules/ScheduleCard";

interface ScheduleListProps {
  schedules: Schedule[];
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "America/Lima",
  }).format(new Date(date));
}

export function ScheduleList({ schedules }: ScheduleListProps) {
  const grouped = schedules.reduce<Record<string, Schedule[]>>(
    (acc, schedule) => {
      const date = new Date(schedule.startAt);

      const key = [
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
      ].join("-");

      if (!acc[key]) acc[key] = [];

      acc[key].push(schedule);

      return acc;
    },
    {}
  );

  const groups = Object.entries(grouped).sort(
    ([a], [b]) => new Date(a).getTime() - new Date(b).getTime()
  );

  if (!schedules.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed p-12 text-center">
        <CalendarDays className="mb-3 h-8 w-8 text-muted-foreground" />
        <h3 className="font-semibold">No schedules found</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          There are no schedules available for this filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groups.map(([key, items]) => (
        <section key={key} className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">
            {formatDate(items[0].startAt)}
          </h2>

          <div className="space-y-3">
            {items
              .sort(
                (a, b) =>
                  new Date(a.startAt).getTime() -
                  new Date(b.startAt).getTime()
              )
              .map((schedule) => (
                <ScheduleCard
                  key={schedule.id}
                  schedule={schedule}
                />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

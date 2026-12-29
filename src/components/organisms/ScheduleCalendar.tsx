
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  Plus,
} from "lucide-react";
import { Schedule } from "@/types/schedules";
import Link from "next/link";
import { formatTime } from "@/helpers/dateFormats";

interface ScheduleCalendarProps {
  schedules?: Schedule[];
  onNewAppointment?: () => void;
}

const START_HOUR = 8;
const END_HOUR = 19;
const HOUR_HEIGHT = 76;

const hours = Array.from(
  { length: END_HOUR - START_HOUR },
  (_, i) => START_HOUR + i
);

const eventStyles = {
  confirmed: {
    card: "border-purple-300 bg-gradient-to-br from-purple-500 to-violet-600 text-white shadow-purple-500/20",
    subtitle: "text-purple-100",
    dot: "bg-purple-200",
  },
  pending: {
    card: "border-blue-300 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/20",
    subtitle: "text-blue-100",
    dot: "bg-blue-200",
  },
  completed: {
    card: "border-emerald-300 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-emerald-500/20",
    subtitle: "text-emerald-100",
    dot: "bg-emerald-200",
  },
  cancelled: {
    card: "border-rose-300 bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-rose-500/20",
    subtitle: "text-rose-100",
    dot: "bg-rose-200",
  },
};

const reservedStyle = {
  card: "border-pink-200 bg-gradient-to-br from-pink-100 to-rose-100 text-rose-800 dark:border-pink-900 dark:from-pink-950/80 dark:to-rose-950/80 dark:text-pink-200",
  subtitle: "text-rose-700 dark:text-pink-300",
  dot: "bg-rose-400",
};

function startOfWeek(date: Date) {
  const result = new Date(date);
  const day = result.getDay();

  result.setDate(result.getDate() - (day === 0 ? 6 : day - 1));
  result.setHours(0, 0, 0, 0);

  return result;
}

function addDays(date: Date, amount: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatWeek(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
  }).format(date);
}

function formatDayNumber(date: Date) {
  return date.getDate().toString().padStart(2, "0");
}

function getDayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function getServiceLabel(schedule: Schedule) {
  return typeof schedule.service === "string"
    ? schedule.service
    : schedule.service?.name ?? "Appointment";
}

function hasValidScheduleDates(schedule: Schedule) {
  const start = new Date(schedule.startAt);
  const end = new Date(schedule.endAt);

  return (
    !Number.isNaN(start.getTime()) &&
    !Number.isNaN(end.getTime()) &&
    end > start
  );
}

function getEventPosition(schedule: Schedule) {
  const start = new Date(schedule.startAt);
  const end = new Date(schedule.endAt);

  const startMinutes =
    start.getHours() * 60 + start.getMinutes();

  const endMinutes =
    end.getHours() * 60 + end.getMinutes();

  const top =
    ((startMinutes - START_HOUR * 60) / 60) * HOUR_HEIGHT;

  const height = Math.max(
    ((endMinutes - startMinutes) / 60) * HOUR_HEIGHT,
    25
  );

  return {
    top,
    height,
  };
}


function ScheduleEvent({ schedule }: { schedule: Schedule }) {

  const style = reservedStyle;

  const content = (
    <div
      className={`${eventStyles[schedule.status]?.card || style.card} overflow-hidden rounded-lg border-l-[3px] border p-2 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110`}
    >
      <div className="flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`} />

        <span className="truncate text-[11px] font-bold">
          {formatTime(schedule.startAt)} - {formatTime(schedule.endAt)}
        </span>
      </div>

      <p className="mt-1 truncate text-xs font-semibold">
        {schedule.title}
      </p>

      <p className={`mt-0.5 truncate text-[10px] ${eventStyles[schedule.status]?.subtitle || style.subtitle}`}>
        {getServiceLabel(schedule)}
      </p>
    </div>
  );

  return (
    <Link
      href={`/in/appointments/${schedule._id}`}
      aria-label={`View appointment: ${schedule.title}`}
      className="absolute inset-x-1 z-10 hover:z-20"
      style={{
        ...getEventPosition(schedule),
        minHeight: 70,
      }}
    >
      {content}
    </Link>
  );
}


export function ScheduleCalendar({
  schedules = [],
  onNewAppointment,
}: ScheduleCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    setSelectedDate(new Date());
  }, []);

  const weekDays = useMemo(() => {
    if (!selectedDate) return [];

    const firstDay = startOfWeek(selectedDate);

    return Array.from(
      { length: 7 },
      (_, index) => addDays(firstDay, index)
    );
  }, [selectedDate]);

  const weekSchedules = useMemo(() => {
    if (!weekDays.length) return [];

    const first = weekDays[0];
    const last = addDays(weekDays[6], 1);

    return schedules.filter((schedule) => {
      const start = new Date(schedule.startAt);

      return (
        hasValidScheduleDates(schedule) &&
        start >= first &&
        start < last
      );
    });
  }, [schedules, weekDays]);

  const navigateWeek = (direction: number) => {
    if (!selectedDate) return;

    setSelectedDate((current) =>
      current ? addDays(current, direction * 7) : current
    );
  };

  if (!selectedDate) {
    return (
      <div className="h-[500px] animate-pulse rounded-2xl bg-muted/50" />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">

      {/* Calendar toolbar */}
      <div className="border-b border-border bg-gradient-to-r from-purple-500/[0.06] via-indigo-500/[0.04] to-blue-500/[0.06] p-4 sm:p-5">

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20">
              <CalendarDays className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-xl font-bold tracking-tight">
                {formatWeek(weekDays[0])}
              </h2>

              <p className="text-xs text-muted-foreground">
                {weekDays[0].toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
                {" - "}
                {weekDays[6].toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">

            <div className="flex items-center rounded-xl border border-border bg-background p-1">
              <button
                onClick={() => navigateWeek(-1)}
                aria-label="Previous week"
                className="rounded-lg p-2 transition hover:bg-muted"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                onClick={() => navigateWeek(1)}
                aria-label="Next week"
                className="rounded-lg p-2 transition hover:bg-muted"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() => setSelectedDate(new Date())}
              className="rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium transition hover:bg-muted"
            >
              Today
            </button>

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
        </div>

        {/* Legend */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          {[
            { label: "Confirmed", color: "bg-purple-500" },
            { label: "Pending", color: "bg-blue-500" },
            { label: "Completed", color: "bg-emerald-500" },
            { label: "Reserved", color: "bg-pink-400" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${item.color}`} />
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>

      </div>

      {/* Calendar grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[850px]">

          {/* Days header */}
          <div className="sticky top-0 z-30 grid grid-cols-[64px_repeat(7,minmax(0,1fr))] border-b border-border bg-card">

            <div className="border-r border-border" />

            {weekDays.map((day) => {
              const isToday = sameDay(day, new Date());

              return (
                <div
                  key={getDayKey(day)}
                  className="border-r border-border px-1 py-4 text-center last:border-r-0"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {formatDay(day)}
                  </p>

                  <div
                    className={`mx-auto mt-2 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition
                      ${isToday
                        ? "bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/30"
                        : "text-foreground hover:bg-muted"
                      }
                    `}
                  >
                    {formatDayNumber(day)}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Time grid */}
          <div className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))]">

            {/* Hours */}
            <div className="border-r border-border bg-muted/20">
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="relative border-b border-border/70 pr-2 text-right"
                  style={{ height: HOUR_HEIGHT }}
                >
                  <span className="relative -top-2 text-[10px] font-medium text-muted-foreground">
                    {new Date(2000, 0, 1, hour).toLocaleTimeString(
                      "en-US",
                      { hour: "numeric", hour12: true }
                    )}
                  </span>
                </div>
              ))}
            </div>

            {/* Day columns */}
            {weekDays.map((day) => {
              const dayEvents = weekSchedules.filter(
                (schedule) =>
                  getDayKey(new Date(schedule.startAt)) === getDayKey(day)
              );

              const isToday = sameDay(day, new Date());

              return (
                <div
                  key={getDayKey(day)}
                  className={`relative border-r border-border/70 last:border-r-0 ${isToday ? "bg-purple-500/[0.025]" : ""}`}
                  style={{
                    height: HOUR_HEIGHT * hours.length,
                  }}
                >
                  {/* Hour lines */}
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      className="border-b border-border/70"
                      style={{ height: HOUR_HEIGHT }}
                    />
                  ))}

                  {/* Appointments */}
                  {dayEvents.map((schedule) => (
                    <ScheduleEvent
                      key={schedule._id}
                      schedule={schedule}
                    />
                  ))}
                </div>
              );
            })}

          </div>
        </div>
      </div>

      {/* Calendar footer */}
      <div className="flex items-center justify-between border-t border-border bg-muted/20 px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock3 className="h-3.5 w-3.5" />
          <span>Working hours: 8:00 AM – 7:00 PM</span>
        </div>

        <span className="text-xs text-muted-foreground">
          {weekSchedules.length} schedules
        </span>
      </div>

    </div>
  );
}

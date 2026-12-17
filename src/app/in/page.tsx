
"use client";

import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Sparkles,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { Schedule } from "@/types/schedules";
import { ScheduleCalendar } from "@/components/organisms/ScheduleCalendar";

// Temporary demo data.
// Replace this with your API response.
const schedules: Schedule[] = [
  {
    id: "1",
    title: "General consultation",
    description: "Initial consultation",
    service: "Consultation",
    startAt: "2026-12-14T10:00:00-05:00",
    endAt: "2026-12-14T11:00:00-05:00",
    status: "confirmed",
  },
  {
    id: "2",
    startAt: "2026-12-14T11:00:00-05:00",
    endAt: "2026-12-14T12:00:00-05:00",
    title: "General consultation",
    status: "confirmed",
    description: "Initial consultation",
  },
  {
    id: "3",
    title: "Follow-up appointment",
    description: "Review session",
    service: "Follow-up",
    startAt: "2026-12-15T14:00:00-05:00",
    endAt: "2026-12-15T15:00:00-05:00",
    status: "pending",
  },
  {
    id: "4",
    startAt: "2026-12-16T09:00:00-05:00",
    endAt: "2026-12-16T10:30:00-05:00",
    title: "Team meeting",
    service: "Meeting",
    status: "confirmed",
  },
  {
    id: "5",
    title: "Personal appointment",
    service: "Consultation",
    startAt: "2026-12-17T11:00:00-05:00",
    endAt: "2026-12-17T12:00:00-05:00",
    status: "completed",
  },
  {
    id: "6",
    startAt: "2026-12-18T15:00:00-05:00",
    endAt: "2026-12-18T16:00:00-05:00",
    title: "General consultation",
    status: "confirmed",
    description: "Initial consultation",
  },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <main className="mx-auto max-w-[1600px] space-y-7 px-4 py-6 sm:px-6 lg:px-8">

      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-2xl border border-purple-200/60 bg-gradient-to-br from-purple-600 via-violet-600 to-indigo-700 p-6 text-white shadow-xl shadow-purple-500/10 sm:p-8">

        {/* Decorative gradients */}
        <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-fuchsia-400/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-purple-100 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Your personal workspace
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Your schedule, your time.
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-purple-100">
              Organize your appointments, discover available
              time slots and keep everything under control.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            <div className="rounded-lg bg-white/20 p-2.5">
              <CalendarDays className="h-6 w-6" />
            </div>

            <div>
              <p className="text-xs text-purple-100">
                Your calendar
              </p>

              <p className="text-sm font-semibold">
                Always up to date
              </p>
            </div>

            <ArrowUpRight className="ml-2 h-4 w-4 text-purple-200" />
          </div>

        </div>
      </section>

      {/* Calendar */}
      <section className="space-y-4">

        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Calendar overview
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Your appointments and everyone's availability.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-2 sm:flex">
            <Clock className="h-3.5 w-3.5 text-purple-500" />
            <span className="text-xs font-medium text-muted-foreground">
              Lima · UTC-5
            </span>
          </div>
        </div>

        <ScheduleCalendar
          schedules={schedules}
          onNewAppointment={() => router.push("/appointments/new")}
        />

      </section>

    </main>
  );
}

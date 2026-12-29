
"use client";

import { useRouter } from "next/navigation";
import {
  CalendarDays,
  List,
  Sparkles,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { Schedule } from "@/types/schedules";
import { ScheduleCalendar } from "@/components/organisms/ScheduleCalendar";
import { ScheduleList } from "@/components/organisms/ScheduleList";
import { toast } from "sonner";
import { GetCall } from "@/helpers/GetCall";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const router = useRouter();

  const [appointments, setAppointments] = useState<Schedule[]>([]);
  const [view, setView] = useState<"calendar" | "list">("calendar");

  const loadAllAppointments = async()=> {
    try{
      const response = await GetCall({url: "/appointment"});

      if (!response?.success || !Array.isArray(response.data)) {
        toast.error(response?.message ?? "Failed to load appointments.");
        return;
      }

      setAppointments(response.data)
    }catch(error){
      console.error("Appointment loading error:", error);
      toast.error("Failed to load appointments. Please try again later.");
    }
  }

  useEffect(()=>{
    loadAllAppointments();
  },[])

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
              Schedule overview
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              View your appointments in a calendar or list.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-2 sm:flex">
              <Clock className="h-3.5 w-3.5 text-purple-500" />
              <span className="text-xs font-medium text-muted-foreground">
                Lima · UTC-5
              </span>
            </div>

            <div
              className="flex items-center rounded-xl border border-border bg-card p-1"
              role="group"
              aria-label="Appointment view"
            >
              <button
                type="button"
                aria-pressed={view === "calendar"}
                onClick={() => setView("calendar")}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  view === "calendar"
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <CalendarDays className="h-4 w-4" />
                <span>Calendar</span>
              </button>
              <button
                type="button"
                aria-pressed={view === "list"}
                onClick={() => setView("list")}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  view === "list"
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <List className="h-4 w-4" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>

        {view === "calendar" ? (
          <ScheduleCalendar
            schedules={appointments}
            onNewAppointment={() => router.push("/in/new-appointment")}
          />
        ) : (
          <ScheduleList
            schedules={appointments}
            onNewAppointment={() => router.push("/in/new-appointment")}
          />
        )}

      </section>

    </main>
  );
}

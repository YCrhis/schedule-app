
"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
  Sparkles,
  MapPin,
  BriefcaseBusiness,
  Eye,
  Info,
} from "lucide-react";

import UIInput from "@/components/ui/UIInput";
import UISelect from "@/components/ui/UISelect";
import UITextArea from "@/components/ui/UITextArea";
import UIButton from "@/components/ui/UIButton";
import { onChangeHandler } from "@/helpers/handlers";
import { statusOptions } from "@/constants/data";
import { ScheduleForm } from "@/types/schedules";
import { PostCall } from "@/helpers/PostCall";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { getAppointments } from "@/helpers/listFilters";
import SimpleAppointment from "@/components/atoms/SimpleAppointment";
import { formatDate } from "@/helpers/dateFormats";
import { GetCall } from "@/helpers/GetCall";
import { ServiceI } from "@/types/Service";


const initialForm: ScheduleForm = {
  title: "",
  description: "",
  startAt: "",
  endAt: "",
  status: "pending",
  service: "",
  location: "",
  userId: "",
};

export default function NewAppointmentPage() {
  const router = useRouter();

  const [form, setForm] = useState<ScheduleForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const [services, setServices] = useState<{ value: string; label: string }[]>([]);


  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const startDate = new Date(form.startAt);
    const endDate = new Date(form.endAt);

    if (
      !form.startAt ||
      !form.endAt ||
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      setError("Please enter a valid starting and ending date.");
      return;
    }

    if (endDate <= startDate) {
      setError("The ending date must be later than the starting date.");
      return;
    }

    setLoading(true);

    try {
      const scheduleData = {
        title: form.title.trim(),
        description: form.description.trim(),
        startAt: startDate.toISOString(),
        endAt: endDate.toISOString(),
        status: form.status,
        service: form.service.trim(),
        location: form.location.trim(),
      };

      const response = await PostCall({ url: "/appointment", data: scheduleData });
      if (response.success) {
        toast.success(response.message);
        router.push("/in");
      } else {
        toast.error(response.message);
      }

    } catch (err) {
      console.error("Schedule creation error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadAppoiments = async () => {
    const [appointments] = await Promise.all([GetCall({ url: "/service" }), getAppointments({ timeStart: form.startAt })]);
    setAppointments(appointments.data);
  }

  const loadServices = async () => {
    const services = await GetCall({ url: "/service" });
    const newServices = services.data.map((d: ServiceI) => ({ value: d._id, label: d.name }));
    setServices(newServices);

  }

  useEffect(() => {
    if (form?.startAt !== "") {
      loadAppoiments();
    }

  }, [form?.startAt])

  useEffect(() => {
    loadServices();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gray-50 px-4 py-8 dark:bg-[#0c0a12] sm:px-6 lg:px-8">

      {/* Decorative backgrounds */}
      <div className="register-glow register-glow-one pointer-events-none" />
      <div className="register-glow register-glow-two pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Back navigation */}
        <Link
          href="/in"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
        >
          <ArrowLeft
            size={17}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to calendar
        </Link>

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="animate-[fadeUp_.5s_ease-out_both]">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-600 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-400">
              <Sparkles size={13} />
              SCHEDULE MANAGEMENT
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Create schedule
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500 dark:text-gray-400 sm:text-base">
              Create and organize an appointment by filling in the information below.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm text-gray-500 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400 sm:flex">
            <CalendarDays size={17} className="text-violet-500" />
            New schedule
          </div>
        </div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Form */}
          <section className="animate-[fadeUp_.6s_ease-out_.1s_both]">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/[0.08] dark:bg-[#15121d] sm:p-8">

              {/* Form heading */}
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                  <CalendarDays size={21} />
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900 dark:text-white">
                    Schedule details
                  </h2>
                  <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                    Provide the details of your appointment.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-7">

                {/* Basic information */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <FileText size={16} className="text-violet-500" />
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Basic information
                    </h3>
                  </div>

                  <UIInput
                    label="Title"
                    name="title"
                    placeholder="e.g. General consultation"
                    leftIcon={<FileText size={18} />}
                    value={form.title}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />

                  <UITextArea
                    label="Description"
                    name="description"
                    placeholder="Add more details about this appointment..."
                    rows={4}
                    value={form.description}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />
                </div>

                {/* Date and time */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <Clock3 size={16} className="text-violet-500" />
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Date and time
                    </h3>
                  </div>

                  <UIInput
                    label="Start date and time"
                    name="startAt"
                    type="datetime-local"
                    required
                    leftIcon={<CalendarDays size={18} />}
                    value={form.startAt}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />

                  <UIInput
                    label="End date and time"
                    name="endAt"
                    type="datetime-local"
                    required
                    min={form.startAt || undefined}
                    leftIcon={<Clock3 size={18} />}
                    value={form.endAt}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />
                </div>

                {/* Service and location */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <BriefcaseBusiness size={16} className="text-violet-500" />
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Service and location
                    </h3>
                    <span className="ml-auto text-xs text-gray-400">
                      Optional
                    </span>
                  </div>

                  <UISelect
                    label="Service"
                    name="service"
                    options={services}
                    value={form.service}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />

                  <UIInput
                    label="Location"
                    name="location"
                    placeholder="e.g. Office 204"
                    leftIcon={<MapPin size={18} />}
                    value={form.location}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />
                </div>

                {/* Status */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                    <Clock3 size={16} className="text-violet-500" />
                    <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Appointment status
                    </h3>
                  </div>

                  <UISelect
                    label="Status"
                    name="status"
                    options={statusOptions}
                    value={form.status}
                    onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  />

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    New appointments are set to pending by default.
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/5 dark:text-red-400">
                    <Info size={17} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 dark:border-white/[0.07] sm:flex-row sm:justify-end">
                  <Link
                    href="/dashboard"
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-gray-200 px-6 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50 dark:border-white/10 dark:text-gray-300 dark:hover:bg-white/5"
                  >
                    Cancel
                  </Link>

                  <UIButton
                    type="submit"
                    size="lg"
                    loading={loading}
                    rightIcon={!loading && <ArrowRight size={18} />}
                  >
                    Create schedule
                  </UIButton>
                </div>
              </form>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-5">

            {/* Visibility information */}
            <div className="overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-500/20 dark:from-violet-500/10 dark:via-[#17131f] dark:to-indigo-500/10">
              <div className="flex items-center gap-1">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-white/10 dark:text-violet-400">
                  <Eye size={20} />
                </div>

                <h3 className="font-semibold mb-3 text-gray-900 dark:text-white">
                  Appointments
                </h3>
              </div>

              <div className="mt-1 mb-3 flex items-center gap-2 border-t border-violet-200/70 pt-4 text-xs text-violet-700 dark:border-white/10 dark:text-violet-300">
                <Info size={15} />
                List of appointments of date {form.startAt}:
              </div>

              <div className="space-y-3">
                {appointments.length > 0 && appointments.map((a: any) => (
                  <SimpleAppointment
                    title={a.title}
                    status={a.status}
                    startAt={formatDate(a.startAt)}
                    key={a.title}
                  />
                ))}
              </div>
            </div>

            {/* Status information */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/[0.08] dark:bg-[#15121d]">
              <div className="mb-4 flex items-center gap-2">
                <Sparkles size={17} className="text-violet-500" />
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Status overview
                </h3>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: "Pending",
                    description: "Waiting for confirmation",
                    color: "bg-amber-400",
                  },
                  {
                    name: "Confirmed",
                    description: "Appointment approved",
                    color: "bg-emerald-400",
                  },
                  {
                    name: "Cancelled",
                    description: "Appointment cancelled",
                    color: "bg-red-400",
                  },
                  {
                    name: "Completed",
                    description: "Appointment finished",
                    color: "bg-blue-400",
                  },
                ].map((item) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Help */}
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                Keep your schedule organized
              </p>
              <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                Make sure the date, time, service and location are correct before saving.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

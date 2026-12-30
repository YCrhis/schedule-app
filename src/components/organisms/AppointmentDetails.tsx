"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  MapPin,
  BriefcaseBusiness,
  FileText,
  Copy,
  Check,
  ArrowUpRight,
  LockKeyhole,
} from "lucide-react";
import { toast } from "sonner";
import { GetCall } from "@/helpers/GetCall";
import { PostCall } from "@/helpers/PostCall";
import type { MySchedule, ScheduleStatus } from "@/types/schedules";

const statusConfig: Record<
  ScheduleStatus,
  { label: string; className: string; dot: string }
> = {
  confirmed: {
    label: "Confirmada",
    className:
      "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20",
    dot: "bg-emerald-500",
  },
  pending: {
    label: "Pendiente",
    className:
      "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20",
    dot: "bg-amber-500",
  },
  cancelled: {
    label: "Cancelada",
    className:
      "bg-red-50 text-red-700 ring-red-200 dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20",
    dot: "bg-red-500",
  },
  completed: {
    label: "Completada",
    className:
      "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20",
    dot: "bg-blue-500",
  },
};

const dateFormatter = new Intl.DateTimeFormat("es-PE", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Lima",
});

const timeFormatter = new Intl.DateTimeFormat("es-PE", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "America/Lima",
});

export default function AppointmentDetails() {
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<{
    appointmentId: string;
    appointment: MySchedule | null;
    failed: boolean;
  } | null>(null);
  const [passwordRequiredFor, setPasswordRequiredFor] = useState<string | null>(
    null
  );
  const { id: appointmentId } = useParams<{ id: string }>();

  useEffect(() => {
    let active = true;

    const loadAppointmentDetails = async () => {
      try {
        const response = await GetCall({
          url: `/appointment/${appointmentId}`,
          auth: true,
        });
        if (!active) return;

        if (response?.requiresPassword) {
          setPasswordRequiredFor(appointmentId);
          return;
        }

        if (!response?.data) {
          throw new Error("Appointment details are unavailable.");
        }

        setResult({
          appointmentId,
          appointment: response.data,
          failed: false,
        });
        setPasswordRequiredFor(null);
      } catch {
        if (active) {
          toast.error(
            "Failed to load appointment details. Please try again later."
          );
          setResult({ appointmentId, appointment: null, failed: true });
        }
      }
    };

    if (appointmentId) {
      loadAppointmentDetails();
    }

    return () => {
      active = false;
    };
  }, [appointmentId]);

  const currentResult =
    result?.appointmentId === appointmentId ? result : null;
  const appointment = currentResult?.appointment ?? null;

  const handleAccessGranted = (appointment: MySchedule) => {
    setResult({ appointmentId, appointment, failed: false });
    setPasswordRequiredFor(null);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Could not copy appointment link");
    }
  };

  if (passwordRequiredFor === appointmentId) {
    return (
      <AppointmentPasswordPrompt
        key={appointmentId}
        appointmentId={appointmentId}
        onAccessGranted={handleAccessGranted}
      />
    );
  }

  if (!appointment) {
    return (
      <p className="mx-auto w-full max-w-3xl py-12 text-center text-sm text-gray-500 dark:text-gray-400">
        {!currentResult
          ? "Loading appointment details..."
          : currentResult.failed
            ? "Could not load appointment details."
            : "Appointment not found."}
      </p>
    );
  }

  function AppointmentPasswordPrompt({
    appointmentId,
    onAccessGranted,
  }: {
    appointmentId: string;
    onAccessGranted: (appointment: MySchedule) => void;
  }) {
    const [accessPassword, setAccessPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [passwordLoading, setPasswordLoading] = useState(false);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPasswordLoading(true);
      setPasswordError("");

      try {
        const response = await PostCall({
          url: `/appointment/${appointmentId}`,
          method: "POST",
          data: { password: accessPassword },
        });

        if (!response?.success || !response.data) {
          setPasswordError(response?.message ?? "Could not verify the password.");
          return;
        }

        onAccessGranted(response.data);
      } catch {
        setPasswordError("Could not verify the password. Please try again.");
      } finally {
        setPasswordLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
        <section
          aria-labelledby="appointment-password-title"
          aria-modal="true"
          className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#17151c]"
          role="dialog"
        >
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
            <LockKeyhole size={22} />
          </div>
          <h1
            className="text-xl font-semibold text-gray-900 dark:text-white"
            id="appointment-password-title"
          >
            Protected appointment
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Enter the access password to view this appointment&apos;s details.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label
              className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              htmlFor="appointment-access-password"
            >
              Password
            </label>
            <input
              autoComplete="current-password"
              autoFocus
              className="h-12 w-full rounded-xl border border-gray-300 bg-transparent px-4 text-sm text-gray-900 outline-none focus:border-violet-500 dark:border-white/10 dark:text-white"
              id="appointment-access-password"
              onChange={(event) => setAccessPassword(event.target.value)}
              required
              type="password"
              value={accessPassword}
            />
            {passwordError && (
              <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                {passwordError}
              </p>
            )}
            <button
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={passwordLoading}
              type="submit"
            >
              {passwordLoading ? "Verifying..." : "View appointment"}
            </button>
          </form>
        </section>
      </div>
    );
  }

  const status = statusConfig[appointment.status];

  const details = [
    {
      icon: CalendarDays,
      label: "Fecha",
      value: dateFormatter.format(new Date(appointment.startAt)),
    },
    {
      icon: Clock3,
      label: "Horario",
      value: `${timeFormatter.format(
        new Date(appointment.startAt)
      )} - ${timeFormatter.format(new Date(appointment.endAt))}`,
    },
    {
      icon: BriefcaseBusiness,
      label: "Servicio",
      value: appointment.service?.name ?? "No especificado",
    },
    {
      icon: MapPin,
      label: "Ubicación",
      value: appointment.location ?? "No especificada",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-6 text-white shadow-xl shadow-purple-500/10 sm:p-8">
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-indigo-300/20 blur-3xl" />

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-purple-100">
                Detalle de tu cita
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {appointment.title}
              </h1>
              <p className="mt-2 text-sm text-purple-100">
                Código: {appointment._id}
              </p>
            </div>

            <div
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${status.className}`}
            >
              <span className={`h-2 w-2 rounded-full ${status.dot}`} />
              {status.label}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm backdrop-blur-sm">
              <CalendarDays size={16} />
              {dateFormatter.format(new Date(appointment.startAt))}
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-sm backdrop-blur-sm">
              <Clock3 size={16} />
              {timeFormatter.format(new Date(appointment.startAt))}
            </div>
          </div>
        </div>
      </div>

      {/* Appointment information */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#17151c] sm:p-6">
        <div className="mb-5">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Información de la cita
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Revisa los datos de tu próxima cita.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                <Icon size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {label}
                </p>
                <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-gray-100">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Description */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#17151c] sm:p-6">
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-purple-500" />
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Descripción
          </h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
          {appointment.description ?? "No hay una descripción disponible."}
        </p>
      </section>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href={`/in/appointments/${appointment._id}/edit`}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-white/10 dark:text-gray-200 dark:hover:bg-white/5"
        >
          Edit appointment
        </Link>

        <button
          onClick={copyLink}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-white/10 dark:text-gray-200 dark:hover:bg-white/5"
        >
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied ? "Enlace copiado" : "Copiar enlace"}
        </button>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:brightness-110"
        >
          Ver calendario
          <ArrowUpRight size={17} />
        </button>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  UserRound,
  BriefcaseBusiness,
  FileText,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

const appointment = {
  id: "apt-001",
  title: "Consulta general",
  description:
    "Cita para una consulta general. Se revisarán los síntomas y se realizará una evaluación inicial.",
  service: "Consulta médica",
  professional: "Dr. Carlos Mendoza",
  startAt: "2026-12-15T10:30:00-05:00",
  endAt: "2026-12-15T11:30:00-05:00",
  status: "confirmed" as const,
  location: "Consultorio 204, Clínica Central",
  notes: "Por favor, llegar 10 minutos antes de la cita.",
};

const statusConfig = {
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

  const status = statusConfig[appointment.status];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Could not copy appointment link");
    }
  };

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
      value: appointment.service,
    },
    {
      icon: UserRound,
      label: "Profesional",
      value: appointment.professional,
    },
    {
      icon: MapPin,
      label: "Ubicación",
      value: appointment.location,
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
                Código: {appointment.id}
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
          {appointment.description}
        </p>

        <div className="mt-5 rounded-xl bg-gray-50 p-4 dark:bg-white/[0.04]">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Indicaciones
          </p>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
            {appointment.notes}
          </p>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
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
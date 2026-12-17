
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X, ExternalLink } from "lucide-react";
import Link from "next/link";
import AppointmentDetails from "./AppointmentDetails";
import { toast } from "sonner";
import { GetCall } from "@/helpers/GetCall";

interface AppointmentDrawerProps {
  appointmentId: string;
}

export function AppointmentDrawer({
  appointmentId,
}: AppointmentDrawerProps) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  const close = () => {
    setVisible(false);

    setTimeout(() => {
      router.back();
    }, 250);
  };

  const loadAppointmentDetails = async () => {
    try {
      const response = await GetCall({ url: `/appointments/${appointmentId}`, auth: true });
      console.log(response)
    } catch (error) {
      toast.error("Failed to load appointment details. Please try again later.");
    }
  }

  useEffect(() => {
    loadAppointmentDetails();
    const timer = requestAnimationFrame(() => {
      setVisible(true);
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);




  return (
    <div className="fixed inset-0 z-[100] flex justify-end">

      {/* Backdrop */}
      <button
        aria-label="Close appointment details"
        onClick={close}
        className={`absolute inset-0 bg-slate-950/40 backdrop-blur-[3px] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"
          }`}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Appointment details"
        className={`
          relative z-10 flex h-full w-full flex-col
          border-l border-border bg-background shadow-2xl
          transition-transform duration-300 ease-out
          sm:max-w-xl
          ${visible ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-border bg-gradient-to-r from-purple-500/[0.06] to-indigo-500/[0.06] px-5 py-4">
          <div>
            <h2 className="font-semibold">
              Appointment details
            </h2>

            <p className="text-xs text-muted-foreground">
              View your reservation information
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/appointments/${appointmentId}`}
              target="_blank"
              aria-label="Open full appointment page"
              className="rounded-lg border border-border p-2 transition hover:bg-muted"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>

            <button
              onClick={close}
              aria-label="Close drawer"
              className="rounded-lg border border-border p-2 transition hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <AppointmentDetails />
        </div>

      </aside>
    </div>
  );
}


"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Clock3,
    FileText,
    UserRound,
    Sparkles,
    CheckCircle2,
    Info,
} from "lucide-react";

import UIInput from "@/components/ui/UIInput";
import UITextArea from "@/components/ui/UITextArea";
import UIButton from "@/components/ui/UIButton";
import { onChangeHandler } from "@/helpers/handlers";

interface AppointmentForm {
    customerName: string;
    date: string;
    startTime: string;
    endTime: string;
    description: string;
}

export default function NewAppointmentPage() {
    const [form, setForm] = useState<AppointmentForm>({
        customerName: "",
        date: "",
        startTime: "",
        endTime: "",
        description: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const updateField = <K extends keyof AppointmentForm>(
        field: K,
        value: AppointmentForm[K]
    ) => {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (form.endTime <= form.startTime) {
            setError("The ending time must be later than the starting time.");
            return;
        }

        setLoading(true);

        try {
            const appointmentData = {
                customerName: form.customerName.trim(),
                date: form.date,
                startTime: form.startTime,
                endTime: form.endTime,
                description: form.description.trim(),
                status: "pending",
            };

            // TODO: Connect to your appointment creation API.
            console.log("New appointment:", appointmentData);

        } catch (err) {
            console.error("Appointment creation error:", err);
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="relative min-h-screen overflow-hidden bg-gray-50 px-4 py-8 dark:bg-[#0c0a12] sm:px-6 lg:px-8">

            {/* Decorative backgrounds */}
            <div className="register-glow register-glow-one pointer-events-none" />
            <div className="register-glow register-glow-two pointer-events-none" />

            <div className="relative z-10 mx-auto max-w-6xl">

                {/* Back navigation */}
                <Link
                    href="/dashboard"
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
                            APPOINTMENT MANAGEMENT
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                            Create appointment
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-500 dark:text-gray-400 sm:text-base">
                            Schedule a new appointment by providing the details below.
                        </p>
                    </div>

                    <div className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white/80 px-4 py-3 text-sm text-gray-500 shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400 sm:flex">
                        <CalendarDays size={17} className="text-violet-500" />
                        New reservation
                    </div>
                </div>

                {/* Main content */}
                <div className="grid gap-6 lg:grid-cols-[1fr_320px]">

                    {/* Form */}
                    <section className="animate-[fadeUp_.6s_ease-out_.1s_both]">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/[0.08] dark:bg-[#15121d] sm:p-8">

                            <div className="mb-7 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                                    <CalendarDays size={21} />
                                </div>

                                <div>
                                    <h2 className="font-semibold text-gray-900 dark:text-white">
                                        Appointment details
                                    </h2>
                                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                                        Complete the information to create your reservation.
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* Customer */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                                        <UserRound size={16} className="text-violet-500" />
                                        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                            Personal information
                                        </h3>
                                    </div>

                                    <UIInput
                                        label="Customer name"
                                        name="customerName"
                                        placeholder="Enter your full name"
                                        leftIcon={<UserRound size={18} />}
                                        autoComplete="name"
                                        required
                                        value={form.customerName}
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
                                        label="Appointment date"
                                        name="date"
                                        type="date"
                                        required
                                        leftIcon={<CalendarDays size={18} />}
                                        value={form.date}
                                        onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                                    />

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <UIInput
                                            label="Starting time"
                                            name="startTime"
                                            type="time"
                                            required
                                            leftIcon={<Clock3 size={18} />}
                                            value={form.startTime}
                                            onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                                        />

                                        <UIInput
                                            label="Ending time"
                                            name="endTime"
                                            type="time"
                                            required
                                            leftIcon={<Clock3 size={18} />}
                                            value={form.endTime}
                                            onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                                        />
                                    </div>

                                    {error && (
                                        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/5 dark:text-red-400">
                                            <Info size={17} className="mt-0.5 shrink-0" />
                                            <span>{error}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Description */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-white/[0.07]">
                                        <FileText size={16} className="text-violet-500" />
                                        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                            Additional information
                                        </h3>
                                        <span className="ml-auto text-xs text-gray-400">
                                            Optional
                                        </span>
                                    </div>

                                    <UITextArea
                                        label="Description"
                                        name="description"
                                        placeholder="Add any details about your appointment..."
                                        rows={4}
                                        value={form.description}
                                        onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                                    />
                                </div>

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
                                        Create appointment
                                    </UIButton>
                                </div>
                            </form>
                        </div>
                    </section>

                    {/* Information sidebar */}
                    <aside className="space-y-5">

                        {/* Status card */}
                        <div className="overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-500/20 dark:from-violet-500/10 dark:via-[#17131f] dark:to-indigo-500/10">
                            <div className="mb-4 flex items-center justify-between">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-white/10 dark:text-violet-400">
                                    <Clock3 size={20} />
                                </div>

                                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                                    Pending
                                </span>
                            </div>

                            <h3 className="font-semibold text-gray-900 dark:text-white">
                                Waiting for confirmation
                            </h3>

                            <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                                Your appointment will be created with pending status.
                                The administrator can review and confirm your reservation.
                            </p>

                            <div className="mt-5 flex items-center gap-2 border-t border-violet-200/70 pt-4 text-xs text-violet-700 dark:border-white/10 dark:text-violet-300">
                                <CheckCircle2 size={15} />
                                Your request will be registered.
                            </div>
                        </div>

                        {/* Summary card */}
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/[0.08] dark:bg-[#15121d]">
                            <div className="mb-4 flex items-center gap-2">
                                <Sparkles size={17} className="text-violet-500" />
                                <h3 className="font-semibold text-gray-900 dark:text-white">
                                    Before you continue
                                </h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                                        <CalendarDays size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                            Choose a suitable date
                                        </p>
                                        <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                                            Make sure the selected date works for you.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                                        <Clock3 size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                            Check your time
                                        </p>
                                        <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                                            Ensure the starting and ending times are correct.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                                        <CheckCircle2 size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                            Wait for confirmation
                                        </p>
                                        <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                                            Your request will initially be pending.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Help */}
                        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5 dark:border-white/[0.08] dark:bg-white/[0.02]">
                            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                                Need help?
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                                If you have questions about scheduling, contact the administrator.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

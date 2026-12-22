
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";

import UIInput from "@/components/ui/UIInput";
import UIButton from "@/components/ui/UIButton";
import { onChangeHandler } from "@/helpers/handlers";
import { PostCall } from "@/helpers/PostCall";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      const response = await PostCall({ url: "/auth/register", data: form });
      if (response.success) {
        setLoading(false);
        router.push("/in")
      }


      // TODO: Connect your register API.
      console.log(form);
    } catch (error) {
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#faf9fc] dark:bg-[#100e15]">

      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="register-glow register-glow-one" />
        <div className="register-glow register-glow-two" />
        <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(#8b5cf6 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Left visual section */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-900 p-12 text-white lg:flex xl:p-16">

        {/* Background decorations */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-[500px] w-[500px] rounded-full bg-purple-400/20 blur-3xl" />

        <div className="absolute right-16 top-36 h-4 w-4 animate-pulse rounded-full bg-violet-300/80" />
        <div className="absolute bottom-48 right-24 h-3 w-3 animate-pulse rounded-full bg-indigo-300/80 [animation-delay:1s]" />

        {/* Brand */}
        <Link href="/login" className="relative z-10 flex w-fit items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-xl">
            <CalendarDays size={23} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Schedly
          </span>
        </Link>

        {/* Hero content */}
        <div className="relative z-10 my-auto max-w-lg py-16">
          <div className="mb-6 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-violet-100 backdrop-blur-md">
            <Sparkles size={15} />
            <span>Your schedule, simplified</span>
          </div>

          <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
            Make time for
            <span className="mt-2 block bg-gradient-to-r from-violet-200 via-white to-indigo-200 bg-clip-text text-transparent">
              what matters.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-violet-100/80">
            Organize your appointments, manage your time and
            keep everything in one beautiful place.
          </p>

          {/* Decorative calendar card */}
          <div className="relative mt-12 max-w-sm animate-[float_6s_ease-in-out_infinite] rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl shadow-indigo-950/20 backdrop-blur-xl">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Your schedule</p>
                <p className="mt-1 text-xs text-violet-100/70">
                  Keep your day organized
                </p>
              </div>

              <div className="rounded-xl bg-white/15 p-2">
                <CalendarDays size={20} />
              </div>
            </div>

            <div className="space-y-3">
              {[
                {
                  time: "09:00 AM",
                  title: "Morning meeting",
                  color: "bg-violet-300",
                },
                {
                  time: "11:30 AM",
                  title: "Consultation",
                  color: "bg-sky-300",
                },
                {
                  time: "03:00 PM",
                  title: "Follow-up",
                  color: "bg-emerald-300",
                },
              ].map((item) => (
                <div
                  key={item.time}
                  className="flex items-center gap-3 rounded-xl bg-white/10 p-3"
                >
                  <div className={`h-9 w-1 rounded-full ${item.color}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-violet-100/70">
                      {item.time}
                    </p>
                  </div>
                  <Check size={16} className="text-emerald-300" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-violet-200/60">
          © 2026 Schedly. All rights reserved.
        </p>
      </section>

      {/* Right form section */}
      <section className="relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-12 sm:px-10 lg:w-1/2 lg:px-12">

        {/* Mobile brand */}
        <Link
          href="/login"
          className="absolute left-6 top-6 flex items-center gap-2 lg:hidden"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
            <CalendarDays size={21} />
          </div>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            Schedly
          </span>
        </Link>

        <div className="w-full max-w-md animate-[fadeUp_.7s_ease-out_both]">

          {/* Form heading */}
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 shadow-sm shadow-violet-500/10 dark:bg-violet-500/10 dark:text-violet-400 lg:hidden">
              <Sparkles size={23} />
            </div>

            <p className="mb-2 text-sm font-semibold text-violet-600 dark:text-violet-400">
              GET STARTED FOR FREE
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
              A few details and you're ready to organize your schedule.
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-zinc-600! bg-white/90 p-6 shadow-xl shadow-violet-900/[0.04] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#191620]/90 dark:shadow-black/20 sm:p-8">

            <form onSubmit={handleSubmit} className="space-y-5">

              <UIInput
                label="Full name"
                name="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                leftIcon={<UserRound size={17} />}
                value={form.name}
                onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                required
              />

              <UIInput
                label="Email address"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                leftIcon={<Mail size={17} />}
                value={form.email}
                onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                required
              />

              <div className="space-y-2">
                <UIInput
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  leftIcon={<LockKeyhole size={17} />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-gray-400 transition hover:text-violet-600 dark:hover:text-violet-400"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  }
                  value={form.password}
                  onChange={(e) => onChangeHandler({ e, setState: setForm, state: form })}
                  minLength={8}
                  required
                />

                <p className="flex items-center gap-1.5 text-xs text-gray-400">
                  <LockKeyhole size={12} />
                  Use at least 8 characters.
                </p>
              </div>

              <div className="pt-2">
                <UIButton
                  type="submit"
                  fullWidth
                  size="lg"
                  loading={loading}
                  disabled={
                    !form.name.trim() ||
                    !form.email.trim() ||
                    !form.password
                  }
                  rightIcon={<Sparkles size={17} />}
                  className="shadow-xl shadow-violet-500/20 hover:-translate-y-0.5"
                >
                  Create account
                </UIButton>
              </div>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-100 dark:bg-white/10" />
              <span className="text-xs text-gray-400">OR</span>
              <div className="h-px flex-1 bg-gray-100 dark:bg-white/10" />
            </div>

            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-semibold text-violet-600 transition hover:text-indigo-600 dark:text-violet-400 dark:hover:text-violet-300"
              >
                Sign in
              </Link>
            </p>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-gray-400 dark:text-gray-500">
            By creating an account, you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-violet-500">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-violet-500">
              Privacy Policy
            </Link>.
          </p>
        </div>
      </section>
    </main>
  );
}

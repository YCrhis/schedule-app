
"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import UIInput from "@/components/ui/UIInput";
import UIButton from "@/components/ui/UIButton";
import { PostCall } from "@/helpers/PostCall";
import { useUserStore } from "@/providers/UserProvider";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function LoginForm() {

  const year = new Date().getFullYear();
  const { login } = useUserStore(state => state);
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await PostCall({ url: "/auth/login", data: form });
      if (response.success) {
        login(response.data);
        router.push("/in")
      } else {
        toast.error(response.message);
      }

    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#0c0a12] lg:grid lg:grid-cols-2">

      {/* LEFT SIDE */}
      <section className="relative hidden min-h-screen overflow-hidden bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-950 p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">

        {/* Decorative backgrounds */}
        <div className="register-glow register-glow-one" />
        <div className="register-glow register-glow-two" />

        <div className="absolute -right-24 top-1/4 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute -right-12 top-[30%] h-56 w-56 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

        {/* Brand */}
        <Link href="/login" className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-md">
            <CalendarDays size={23} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            Schedly
          </span>
        </Link>

        {/* Hero content */}
        <div className="relative z-10 mx-auto w-full max-w-xl space-y-8">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-md">
            <Sparkles size={15} />
            Your time, organized.
          </div>

          <div className="space-y-5">
            <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
              Welcome back.
              <br />
              <span className="bg-gradient-to-r from-violet-200 via-white to-indigo-200 bg-clip-text text-transparent">
                Let's get things done.
              </span>
            </h1>

            <p className="max-w-md text-lg leading-relaxed text-white/70">
              Your schedule is waiting for you. Sign in and
              keep everything organized, one appointment at a time.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-4 pt-2">
            {[
              "Manage all your appointments",
              "Keep track of your upcoming events",
              "Stay organized wherever you go",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                  <CheckCircle2 size={15} />
                </div>
                <span className="text-sm text-white/80">{item}</span>
              </div>
            ))}
          </div>

          {/* Floating card */}
          <div className="relative mt-12 max-w-sm animate-[float_6s_ease-in-out_infinite]">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/60">YOUR SCHEDULE</p>
                  <h3 className="mt-1 text-lg font-semibold">
                    Today&apos;s overview
                  </h3>
                </div>

                <div className="rounded-xl bg-white/15 p-2">
                  <CalendarDays size={20} />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                  <div className="h-10 w-1 rounded-full bg-violet-300" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Team meeting</p>
                    <p className="mt-1 text-xs text-white/60">
                      <Clock3 size={11} className="mr-1 inline" />
                      09:00 AM
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-400/20 px-2 py-1 text-[10px] text-emerald-200">
                    Confirmed
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                  <div className="h-10 w-1 rounded-full bg-indigo-300" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Client appointment</p>
                    <p className="mt-1 text-xs text-white/60">
                      <Clock3 size={11} className="mr-1 inline" />
                      11:30 AM
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-400/20 px-2 py-1 text-[10px] text-blue-200">
                    Upcoming
                  </span>
                </div>
              </div>
            </div>

            {/* Floating notification */}
            <div className="absolute -right-8 -top-7 flex items-center gap-3 rounded-xl border border-white/20 bg-white/95 p-3 text-gray-800 shadow-xl dark:bg-[#211a30] dark:text-white">
              <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                <CheckCircle2 size={17} />
              </div>
              <div>
                <p className="text-xs font-semibold">You&apos;re all set!</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                  Your day is organized
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-white/50">
          <span>© {year} Schedly</span>
          <span>Make every moment count.</span>
        </div>
      </section>

      {/* RIGHT SIDE */}
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-10 sm:px-12 lg:px-12 xl:px-20">

        {/* Mobile decorative elements */}
        <div className="register-glow register-glow-one lg:hidden" />
        <div className="register-glow register-glow-two lg:hidden" />

        <div className="relative z-10 mx-auto w-full max-w-md">

          {/* Mobile brand */}
          <Link href="/login" className="mb-12 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/20">
              <CalendarDays size={23} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Schedly
            </span>
          </Link>

          {/* Form heading */}
          <div className="mb-9 animate-[fadeUp_.7s_ease-out_both]">
            <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <LockKeyhole size={23} />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Welcome back!
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Login form */}
          <form
            onSubmit={handleSubmit}
            className="animate-[fadeUp_.7s_ease-out_.1s_both] space-y-6"
          >
            <UIInput
              label="Email address"
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              leftIcon={<Mail size={18} />}
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
            />

            <div className="space-y-2">
              <UIInput
                label="Password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                leftIcon={<LockKeyhole size={18} />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-500/10 dark:hover:text-violet-400"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                }
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
              />
            </div>

            {/* Remember me / Forgot password */}
            <div className="flex items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-violet-600 focus:ring-violet-500 dark:border-white/20 dark:bg-white/5"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Remember me
                </span>
              </label>

              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-violet-600 transition-colors hover:text-indigo-600 dark:text-violet-400 dark:hover:text-violet-300"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <UIButton
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              rightIcon={!loading && <ArrowRight size={18} />}
              className="mt-2"
            >
              Sign in
            </UIButton>
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/10" />
            <span className="text-xs font-medium text-gray-400">
              NEW TO SCHEDLY?
            </span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-white/10" />
          </div>

          {/* Register link */}
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-violet-600 transition-colors hover:text-indigo-600 dark:text-violet-400 dark:hover:text-violet-300"
            >
              Create account
            </Link>
          </p>

          {/* Footer */}
          <div className="mt-12 text-center text-xs text-gray-400 dark:text-gray-500">
            By continuing, you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-2 hover:text-violet-500">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-violet-500">
              Privacy Policy
            </Link>
            .
          </div>
        </div>
      </section>
    </main>
  );
}

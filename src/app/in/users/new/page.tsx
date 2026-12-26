
"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  CalendarPlus,
  Pencil,
  Trash2,
  Users,
  Info,
  Check,
} from "lucide-react";

import UIButton from "@/components/ui/UIButton";
import UIInput from "@/components/ui/UIInput";
import UISelect from "@/components/ui/UISelect";
import { onChangeHandler } from "@/helpers/handlers";
import { PostCall } from "@/helpers/PostCall";
import { GetCall } from "@/helpers/GetCall";
import { roleOptions, statusUserOptions } from "@/constants/data";
import { UserRoleI, UserStatusI } from "@/types/user";

interface UserForm {
  name: string;
  email: string;
  password: string;
  role: UserRoleI;
  status: UserStatusI
}

export default function UserFormPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const userId = searchParams.get("edit");
  const isEditing = Boolean(userId);

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState<UserForm>({
    name: "",
    email: "",
    password: "",
    role: UserRoleI.normal,
    status: UserStatusI.ative
  });

  useEffect(() => {
    if (!userId) return;

    const loadUser = async () => {
      const response = await GetCall({ url: `/user/${userId}`, auth: true });
      if (!response.success) return;

      setForm({
        name: response.data.name ?? "",
        email: response.data.email ?? "",
        password: "",
        role: response.data.role ?? UserRoleI.normal,
        status: response.data.isActive ? UserStatusI.ative : UserStatusI.inactive,
      });
    };

    loadUser();
  }, [userId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        role: form.role,
        isActive: form.status === UserStatusI.ative,
        ...(form.password ? { password: form.password } : {}),
      };

      const response = await PostCall({
        url: isEditing ? `/user/${userId}` : "/auth/register",
        data: payload,
        method: isEditing ? "PUT" : "POST",
      });

      if (response.success) {
        router.push("/in/users");
      }
    } catch (error) {
      console.error("User save error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-full bg-[#faf9fc] dark:bg-[#100e15]">
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div>
          <button
            type="button"
            onClick={() => router.push("/in/users")}
            className="mb-5 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
          >
            <ArrowLeft size={16} />
            Back to users
          </button>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400">
                <Users size={16} />
                User management
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                {isEditing ? "Edit user" : "Create user"}
              </h1>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {isEditing
                  ? "Update the user's information and permissions."
                  : "Add a new member to your workspace."}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">

          {/* Form */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#17141c] sm:p-7">

            <div className="mb-6 border-b border-gray-100 pb-5 dark:border-white/[0.07]">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                General information
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Enter the account details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <UIInput
                label="Full name"
                name="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                leftIcon={<UserRound size={17} />}
                value={form.name}
                onChange={(e) =>
                  onChangeHandler({ e, setState: setForm, state: form })
                }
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
                onChange={(e) =>
                  onChangeHandler({ e, setState: setForm, state: form })
                }
                required
              />

              <div className="space-y-2">
                <UIInput
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={
                    isEditing ? "Leave empty to keep current password" : "Create a password"
                  }
                  autoComplete="new-password"
                  leftIcon={<LockKeyhole size={17} />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-gray-400 transition hover:text-violet-600 dark:hover:text-violet-400"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  }
                  value={form.password}
                  onChange={(e) =>
                    onChangeHandler({ e, setState: setForm, state: form })
                  }
                  minLength={8}
                  required={!isEditing}
                />

                <p className="text-xs text-gray-400">
                  {isEditing
                    ? "Only enter a password if you want to change it."
                    : "Use at least 8 characters."}
                </p>
              </div>

              <div className="space-y-2">
                <UISelect
                  label="User role"
                  name="role"
                  options={roleOptions}
                  value={form.role}
                  onChange={(e) =>
                    onChangeHandler({ e, setState: setForm, state: form })
                  }
                />

                <div className="flex items-start gap-2 rounded-xl bg-violet-50 p-3 dark:bg-violet-500/[0.07]">
                  <Info
                    size={15}
                    className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-400"
                  />
                  <p className="text-xs leading-5 text-violet-700 dark:text-violet-300">
                    {form.role === UserRoleI.administrator
                      ? "This user will have administrative permissions, including user management."
                      : "This user will only be able to create and update appointments."}
                  </p>
                </div>

                 <UISelect
                  label="User status"
                  name="role"
                  options={statusUserOptions}
                  value={form.role}
                  onChange={(e) =>
                    onChangeHandler({ e, setState: setForm, state: form })
                  }
                />
              </div>

              

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 dark:border-white/[0.07] sm:flex-row sm:justify-end">
                <UIButton
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/in/users")}
                >
                  Cancel
                </UIButton>

                <UIButton
                  type="submit"
                  loading={loading}
                  disabled={
                    !form.name.trim() ||
                    !form.email.trim() ||
                    (!isEditing && !form.password)
                  }
                  leftIcon={<Check size={17} />}
                >
                  {isEditing ? "Save changes" : "Create user"}
                </UIButton>
              </div>
            </form>
          </section>

          {/* Permissions information */}
          <aside className="space-y-4">

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#17141c]">
              <div className="mb-5">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Role permissions
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  What each role can do.
                </p>
              </div>

              {/* Admin */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Administrator
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Full access
                    </p>
                  </div>
                </div>

                <Permission icon={<CalendarPlus size={15} />} text="Create appointments" />
                <Permission icon={<Users size={15} />} text="Create users" />
                <Permission icon={<Trash2 size={15} />} text="Delete users" />
              </div>

              <div className="my-5 border-t border-gray-100 dark:border-white/[0.07]" />

              {/* Normal user */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <UserRound size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Normal user
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Limited access
                    </p>
                  </div>
                </div>

                <Permission icon={<CalendarPlus size={15} />} text="Create appointments" />
                <Permission icon={<Pencil size={15} />} text="Update appointments" />
              </div>
            </div>

            {/* Small note */}
            <div className="rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4 dark:border-amber-500/10 dark:bg-amber-500/[0.05]">
              <div className="flex items-start gap-2.5">
                <Info size={16} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    Important
                  </p>
                  <p className="mt-1 text-xs leading-5 text-amber-700 dark:text-amber-400/80">
                    Assign administrator permissions only to trusted members.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Permission({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2.5 text-xs text-gray-600 dark:text-gray-400">
      <span className="text-violet-500 dark:text-violet-400">{icon}</span>
      {text}
    </div>
  );
}

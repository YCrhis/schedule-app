
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Users,
  Mail,
  ShieldCheck,
  UserRound,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  UserCog,
} from "lucide-react";
import Link from "next/link";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  isActive: boolean;
  createdAt: string;
}

const initialUsers: User[] = [
  {
    id: "1",
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "admin",
    isActive: true,
    createdAt: "Dec 10, 2026",
  },
  {
    id: "2",
    name: "Samantha Lee",
    email: "samantha@example.com",
    role: "user",
    isActive: true,
    createdAt: "Dec 12, 2026",
  },
  {
    id: "3",
    name: "Daniel Smith",
    email: "daniel@example.com",
    role: "user",
    isActive: true,
    createdAt: "Dec 14, 2026",
  },
  {
    id: "4",
    name: "Olivia Brown",
    email: "olivia@example.com",
    role: "user",
    isActive: false,
    createdAt: "Dec 15, 2026",
  },
];

export default function UsersPage() {
  const [users] = useState<User[]>(initialUsers);
  const [search, setSearch] = useState("");

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return users;

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query)
    );
  }, [users, search]);

  const activeUsers = users.filter((user) => user.isActive).length;
  const adminUsers = users.filter((user) => user.role === "admin").length;

  return (
    <main className="relative min-h-full overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-violet-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-violet-600 dark:text-violet-400">
              <Users size={16} />
              <span className="font-medium">Administration</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
              Users
            </h1>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Manage the people who have access to your workspace.
            </p>
          </div>

          <Link
            type="button"
            href="/in/users/new"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-700 hover:shadow-violet-600/30"
          >
            <Plus size={18} />
            Add user
          </Link>
        </div>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            icon={<Users size={20} />}
            label="Total users"
            value={users.length}
            description="Registered accounts"
            iconStyle="bg-violet-500/10 text-violet-600 dark:text-violet-400"
          />

          <SummaryCard
            icon={<CheckCircle2 size={20} />}
            label="Active users"
            value={activeUsers}
            description="Accounts currently enabled"
            iconStyle="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />

          <SummaryCard
            icon={<ShieldCheck size={20} />}
            label="Administrators"
            value={adminUsers}
            description="Users with admin permissions"
            iconStyle="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
          />
        </section>

        {/* User list */}
        <section className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#17141c]/80">
          <div className="flex flex-col gap-4 border-b border-gray-200/80 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                All users
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {users.length} registered accounts
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-violet-500"
              />
            </div>
          </div>

          {/* Desktop headings */}
          <div className="hidden grid-cols-[minmax(200px,1.5fr)_minmax(150px,1fr)_120px_110px_40px] gap-4 border-b border-gray-200/80 bg-gray-50/70 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:border-white/10 dark:bg-white/[0.02] sm:grid">
            <span>User</span>
            <span>Role</span>
            <span>Status</span>
            <span>Joined</span>
            <span />
          </div>

          <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <UserRow key={user.id} user={user} />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-white/5">
                  <UserRound size={22} />
                </div>
                <p className="font-medium text-gray-900 dark:text-white">
                  No users found
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Try searching with another name or email.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 border-t border-gray-200/80 px-5 py-4 text-xs text-gray-500 dark:border-white/10 dark:text-gray-400 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {filteredUsers.length} of {users.length} users
            </span>
            <span>Only authorized users can access this section.</span>
          </div>
        </section>
      </div>
    </main>
  );
}

/* Summary card */

function SummaryCard({
  icon,
  label,
  value,
  description,
  iconStyle,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  description: string;
  iconStyle: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#17141c]/80">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            {value}
          </p>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconStyle}`}>
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
        {description}
      </p>
    </div>
  );
}

/* User row */

function UserRow({ user }: { user: User }) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="grid grid-cols-1 gap-4 px-5 py-4 transition hover:bg-gray-50/80 dark:hover:bg-white/[0.025] sm:grid-cols-[minmax(200px,1.5fr)_minmax(150px,1fr)_120px_110px_40px] sm:items-center sm:gap-4 sm:px-6">
      {/* User information */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white shadow-sm shadow-violet-500/20">
          {initials}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
            {user.name}
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <Mail size={12} />
            <span className="truncate">{user.email}</span>
          </div>
        </div>
      </div>

      {/* Role */}
      <div className="flex items-center gap-2 sm:block">
        <span className="text-xs text-gray-400 sm:hidden">Role:</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
            user.role === "admin"
              ? "bg-violet-500/10 text-violet-700 dark:text-violet-300"
              : "bg-gray-100 text-gray-600 dark:bg-white/[0.06] dark:text-gray-300"
          }`}
        >
          {user.role === "admin" ? (
            <ShieldCheck size={13} />
          ) : (
            <UserRound size={13} />
          )}
          {user.role === "admin" ? "Administrator" : "User"}
        </span>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 sm:block">
        <span className="text-xs text-gray-400 sm:hidden">Status:</span>
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
            user.isActive
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-gray-400 dark:text-gray-500"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              user.isActive ? "bg-emerald-500" : "bg-gray-400"
            }`}
          />
          {user.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      {/* Joined */}
      <div className="flex items-center gap-2 sm:block">
        <span className="text-xs text-gray-400 sm:hidden">Joined:</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {user.createdAt}
        </span>
      </div>

      {/* Actions */}
      <div className="flex justify-end">
        <button
          type="button"
          aria-label={`Actions for ${user.name}`}
          onClick={() => {
            // TODO: Open user actions menu.
          }}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <MoreHorizontal size={19} />
        </button>
      </div>
    </div>
  );
}

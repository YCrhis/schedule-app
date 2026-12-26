import Link from "next/link";
import { toast } from "sonner";
import {
  Mail,
  Pencil,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";

export interface UserRowData {
  _id: string;
  name: string;
  email: string;
  role: "administrator" | "normal";
  isActive: boolean;
  createdAt: string;
}

interface UserRowProps {
  user: UserRowData;
  canManage: boolean;
  onDeleted: () => void;
}

export default function UserRow({
  user,
  canManage,
  onDeleted,
}: UserRowProps) {
  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const deleteUser = async () => {
    const response = await fetch(`/api/user/${user._id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (response.ok) {
      onDeleted();
      toast.success(`${user.name} has been deleted.`);
      return;
    }

    const result = await response.json().catch(() => null);
    toast.error(result?.message ?? "Could not delete the user.");
  };

  const handleDelete = () => {
    toast(`Delete ${user.name}?`, {
      description: "This action cannot be undone.",
      action: {
        label: "Delete",
        onClick: deleteUser,
      },
      cancel: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });
  };

  return (
    <div
      className={`grid grid-cols-1 gap-4 px-5 py-4 transition hover:bg-gray-50/80 dark:hover:bg-white/[0.025] sm:items-center sm:gap-4 sm:px-6 ${
        canManage
          ? "sm:grid-cols-[minmax(200px,1.5fr)_minmax(150px,1fr)_120px_110px_110px]"
          : "sm:grid-cols-[minmax(200px,1.5fr)_minmax(150px,1fr)_120px_110px]"
      }`}
    >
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

      <div className="flex items-center gap-2 sm:block">
        <span className="text-xs text-gray-400 sm:hidden">Role:</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
            user.role === "administrator"
              ? "bg-violet-500/10 text-violet-700 dark:text-violet-300"
              : "bg-gray-100 text-gray-600 dark:bg-white/[0.06] dark:text-gray-300"
          }`}
        >
          {user.role === "administrator" ? (
            <ShieldCheck size={13} />
          ) : (
            <UserRound size={13} />
          )}
          {user.role === "administrator" ? "Administrator" : "User"}
        </span>
      </div>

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

      <div className="flex items-center gap-2 sm:block">
        <span className="text-xs text-gray-400 sm:hidden">Joined:</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {user.createdAt}
        </span>
      </div>

      {canManage && (
        <div className="flex items-center justify-end gap-1">
          <Link
            href={`/in/users/new?edit=${user._id}`}
            aria-label={`Edit ${user.name}`}
            title="Edit user"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-500/10 dark:hover:text-violet-400"
          >
            <Pencil size={16} />
          </Link>
          <button
            type="button"
            aria-label={`Delete ${user.name}`}
            title="Delete user"
            onClick={handleDelete}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

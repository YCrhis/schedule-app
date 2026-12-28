import { ServiceI } from "@/types/Service";
import { BriefcaseBusiness, Pencil, Trash2 } from "lucide-react";

export function ServiceRow({
  service,
  onEdit,
  onDelete,
}: {
  service: ServiceI;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex flex-col gap-4 px-5 py-4 transition hover:bg-gray-50/80 dark:hover:bg-white/[0.025] sm:grid sm:grid-cols-[minmax(0,1fr)_150px_100px] sm:items-center sm:gap-4 sm:px-6">

      {/* Service name */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
          <BriefcaseBusiness size={18} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
            {service.name}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Service
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 sm:block">
        <span className="text-xs text-gray-400 sm:hidden">Status:</span>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
            service.isActive
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-gray-400 dark:text-gray-500"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              service.isActive ? "bg-emerald-500" : "bg-gray-400"
            }`}
          />
          {service.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Edit ${service.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-500/10 dark:hover:text-violet-400"
        >
          <Pencil size={16} />
        </button>

        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${service.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
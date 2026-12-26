
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BriefcaseBusiness,
  CheckCircle2,
  XCircle,
  MoreHorizontal,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface Service {
  id: string;
  name: string;
  isActive: boolean;
}

const initialServices: Service[] = [
  { id: "1", name: "General consultation", isActive: true },
  { id: "2", name: "Personal appointment", isActive: true },
  { id: "3", name: "Technical support", isActive: false },
  { id: "4", name: "Follow-up session", isActive: true },
];

export default function ServicesPage() {
  const router = useRouter();

  const [services, setServices] = useState<Service[]>(initialServices);
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return services;

    return services.filter((service) =>
      service.name.toLowerCase().includes(query)
    );
  }, [services, search]);

  const activeCount = services.filter((service) => service.isActive).length;
  const inactiveCount = services.length - activeCount;

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmed) return;

    // TODO: Connect delete API.
    setServices((prev) => prev.filter((service) => service.id !== id));
  };

  return (
    <main className="relative min-h-full overflow-hidden bg-[#faf9fc] dark:bg-[#100e15]">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-violet-500/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600 dark:text-violet-400">
              <BriefcaseBusiness size={16} />
              Management
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
              Services
            </h1>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Manage the services available for appointments.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/in/services/new")}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:bg-violet-700"
          >
            <Plus size={18} />
            Add service
          </button>
        </div>

        {/* Summary cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            label="Total services"
            value={services.length}
            icon={<BriefcaseBusiness size={20} />}
            iconClass="bg-violet-500/10 text-violet-600 dark:text-violet-400"
          />

          <SummaryCard
            label="Active services"
            value={activeCount}
            icon={<CheckCircle2 size={20} />}
            iconClass="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          />

          <SummaryCard
            label="Inactive services"
            value={inactiveCount}
            icon={<XCircle size={20} />}
            iconClass="bg-gray-100 text-gray-500 dark:bg-white/[0.06] dark:text-gray-400"
          />
        </section>

        {/* Services list */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white/90 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#17141c]/90">

          {/* List header */}
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 dark:border-white/[0.07] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900 dark:text-white">
                All services
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {services.length} services registered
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
                placeholder="Search services..."
                className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:focus:border-violet-500"
              />
            </div>
          </div>

          {/* Desktop table heading */}
          <div className="hidden grid-cols-[minmax(0,1fr)_150px_100px] items-center gap-4 border-b border-gray-100 bg-gray-50/70 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:border-white/[0.07] dark:bg-white/[0.02] sm:grid">
            <span>Service name</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-gray-100 dark:divide-white/[0.06]">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <ServiceRow
                  key={service.id}
                  service={service}
                  onEdit={() => router.push(`/in/services/${service.id}/edit`)}
                  onDelete={() => handleDelete(service.id)}
                />
              ))
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100 text-gray-400 dark:bg-white/[0.05]">
                  <BriefcaseBusiness size={22} />
                </div>

                <p className="font-medium text-gray-900 dark:text-white">
                  No services found
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Try another search or create a new service.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500 dark:border-white/[0.07] dark:text-gray-400">
            Showing {filteredServices.length} of {services.length} services
          </div>
        </section>
      </div>
    </main>
  );
}

/* Summary card */

function SummaryCard({
  label,
  value,
  icon,
  iconClass,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white/90 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#17141c]/90">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </p>

          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            {value}
          </p>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

/* Service row */

function ServiceRow({
  service,
  onEdit,
  onDelete,
}: {
  service: Service;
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

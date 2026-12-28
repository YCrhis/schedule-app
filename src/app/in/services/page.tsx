
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  BriefcaseBusiness,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ServiceI } from "@/types/Service";
import { GetCall } from "@/helpers/GetCall";
import { ServiceRow } from "@/components/molecules/ServiceRow";
import { SummaryCard } from "../../../components/molecules/SummaryCard";
import { ServiceEditModal } from "@/components/organisms/ServiceEditModal";
import { PostCall } from "@/helpers/PostCall";
import { toast } from "sonner";


export default function ServicesPage() {
  const router = useRouter();

  const [services, setServices] = useState<ServiceI[]>([]);
  const [search, setSearch] = useState("");
  const [editingService, setEditingService] = useState<ServiceI | null>(null);

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return services;

    return services.filter((service) =>
      service.name.toLowerCase().includes(query)
    );
  }, [services, search]);

  const activeCount = services.filter((service) => service.isActive).length;
  const inactiveCount = services.length - activeCount;

  const loadInformation = async() => {
    const response = await GetCall({url: "/service"});
    setServices(response.data)
  }

  const deleteService = async (id: string) => {
    try {
      const response = await PostCall({
        url: `/service/${id}`,
        method: "DELETE",
      });

      if (!response?.success) {
        toast.error(response?.message ?? "Could not delete the service.");
        return;
      }

      setServices((currentServices) =>
        currentServices.filter((service) => service._id !== id)
      );
      toast.success("Service deleted.");
    } catch (error) {
      console.error("Service delete error:", error);
      toast.error("Could not delete the service. Please try again.");
    }
  };

  const handleDelete = (service: ServiceI) => {
    toast(`Delete ${service.name}?`, {
      description: "This action cannot be undone.",
      action: {
        label: "Delete",
        onClick: () => deleteService(service._id),
      },
      cancel: {
        label: "Cancel",
        onClick: () => toast.dismiss(),
      },
    });
  };

  useEffect(() => {
    loadInformation();
  }, []);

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
                  key={service._id}
                  service={service}
                  onEdit={() => setEditingService(service)}
                  onDelete={() => handleDelete(service)}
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
      {editingService && (
        <ServiceEditModal
          service={editingService}
          onClose={() => setEditingService(null)}
          onUpdated={(updatedService) =>
            setServices((currentServices) =>
              currentServices.map((currentService) =>
                currentService._id === updatedService._id
                  ? updatedService
                  : currentService
              )
            )
          }
        />
      )}
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  Info,
  Power,
} from "lucide-react";

import UIButton from "@/components/ui/UIButton";
import UIInput from "@/components/ui/UIInput";
import UISelect from "@/components/ui/UISelect";
import { GetCall } from "@/helpers/GetCall";
import { onChangeHandler } from "@/helpers/handlers";
import { PostCall } from "@/helpers/PostCall";

export interface ServiceFormData {
  name: string;
  isActive: "true" | "false";
}

interface ServiceFormProps {
  mode: "create" | "edit";
  serviceId?: string;
}

export default function ServiceForm({ mode, serviceId }: ServiceFormProps) {
  const router = useRouter();
  const isEditing = mode === "edit";
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ServiceFormData>({
    name: "",
    isActive: "true",
  });

  useEffect(() => {
    if (!isEditing || !serviceId) return;

    const loadService = async () => {
      const response = await GetCall({ url: `/service/${serviceId}` });
      if (!response?.success) return;

      setForm({
        name: response.data.name ?? "",
        isActive: response.data.isActive === false ? "false" : "true",
      });
    };

    loadService();
  }, [isEditing, serviceId]);

  const statusOptions = [
    { label: "Active", value: "true" },
    { label: "Inactive", value: "false" },
  ];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setLoading(true);

      const payload = {
        name: form.name.trim(),
        isActive: form.isActive === "true",
      };

      const response = await PostCall({
        url: isEditing ? `/service/${serviceId}` : "/service",
        data: payload,
        method: isEditing ? "PUT" : "POST",
      });

      if (response?.success) router.push("/in/services");
    } catch (error) {
      console.error("Service save error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-full overflow-hidden w-full">
      <div className="relative mx-auto space-y-6 p-4 sm:p-6 lg:p-8">
        <div>
          <button
            type="button"
            onClick={() => router.push("/in/services")}
            className="mb-5 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
          >
            <ArrowLeft size={16} />
            Back to services
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
              <BriefcaseBusiness size={23} />
            </div>

            <div>
              <p className="mb-1 text-sm font-medium text-violet-600 dark:text-violet-400">
                Service management
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                {isEditing ? "Edit service" : "Create service"}
              </h1>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {isEditing
                  ? "Update this appointment service."
                  : "Add a new service to your appointment options."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#17141c] sm:p-7">
            <div className="mb-6 border-b border-gray-100 pb-5 dark:border-white/[0.07]">
              <h2 className="font-semibold text-gray-900 dark:text-white">
                Service information
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Fill in the basic information for this service.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <UIInput
                label="Service name"
                name="name"
                type="text"
                placeholder="e.g. General consultation"
                leftIcon={<BriefcaseBusiness size={17} />}
                value={form.name}
                onChange={(event) =>
                  onChangeHandler({ e: event, setState: setForm, state: form })
                }
                required
                maxLength={100}
              />

              <div className="space-y-2">
                <UISelect
                  label="Status"
                  name="isActive"
                  options={statusOptions}
                  value={form.isActive}
                  onChange={(event) =>
                    onChangeHandler({ e: event, setState: setForm, state: form })
                  }
                />
                <p className="text-xs text-gray-400">
                  Inactive services won&apos;t be available for new appointments.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 dark:border-white/[0.07] sm:flex-row sm:justify-end">
                <UIButton
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/in/services")}
                >
                  Cancel
                </UIButton>
                <UIButton
                  type="submit"
                  loading={loading}
                  disabled={!form.name.trim()}
                  leftIcon={<Check size={17} />}
                >
                  {isEditing ? "Save changes" : "Create service"}
                </UIButton>
              </div>
            </form>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#17141c]">
              <div className="mb-5">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Service preview
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  This is how your service will appear.
                </p>
              </div>

              <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-white/[0.06] dark:bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    <BriefcaseBusiness size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                      {form.name.trim() || "Service name"}
                    </p>
                    <span
                      className={`mt-1 inline-flex items-center gap-1.5 text-xs font-medium ${
                        form.isActive === "true"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-gray-400 dark:text-gray-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          form.isActive === "true" ? "bg-emerald-500" : "bg-gray-400"
                        }`}
                      />
                      {form.isActive === "true" ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-violet-200/70 bg-violet-50/70 p-4 dark:border-violet-500/10 dark:bg-violet-500/[0.05]">
              <div className="flex items-start gap-2.5">
                <Info size={16} className="mt-0.5 shrink-0 text-violet-600 dark:text-violet-400" />
                <div>
                  <p className="text-xs font-semibold text-violet-800 dark:text-violet-300">
                    About services
                  </p>
                  <p className="mt-1 text-xs leading-5 text-violet-700 dark:text-violet-400/80">
                    Services help organize the types of appointments available in your workspace.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-[#17141c]">
              <div className="flex items-center gap-2">
                <Power size={16} className="text-gray-400" />
                <p className="text-xs font-semibold text-gray-900 dark:text-white">
                  Service availability
                </p>
              </div>
              <div className="mt-3 space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="mt-0.5 text-emerald-500" />
                  <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Active:</span>{" "}
                    Can be selected when creating appointments.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gray-400" />
                  <p className="text-xs leading-5 text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-700 dark:text-gray-300">Inactive:</span>{" "}
                    Hidden from new appointment options.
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

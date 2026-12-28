"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, Check, X } from "lucide-react";
import { toast } from "sonner";
import UIButton from "@/components/ui/UIButton";
import UIInput from "@/components/ui/UIInput";
import UISelect from "@/components/ui/UISelect";
import { PostCall } from "@/helpers/PostCall";
import { ServiceI } from "@/types/Service";

interface ServiceEditModalProps {
  service: ServiceI;
  onClose: () => void;
  onUpdated: (service: ServiceI) => void;
}

export function ServiceEditModal({
  service,
  onClose,
  onUpdated,
}: ServiceEditModalProps) {
  const [name, setName] = useState(service.name);
  const [isActive, setIsActive] = useState(service.isActive ? "true" : "false");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !saving) onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, saving]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      setSaving(true);
      const response = await PostCall({
        url: `/service/${service._id}`,
        method: "PUT",
        data: { name: name.trim(), isActive: isActive === "true" },
      });

      if (!response?.success) {
        toast.error(response?.message ?? "Could not update the service.");
        return;
      }

      onUpdated(response.data);
      toast.success("Service updated.");
      onClose();
    } catch (error) {
      console.error("Service update error:", error);
      toast.error("Could not update the service. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close service editor"
        onClick={onClose}
        disabled={saving}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-[3px]"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-service-title"
        className="relative z-10 w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#17141c]"
      >
        <header className="flex items-start justify-between border-b border-gray-100 p-5 dark:border-white/[0.07] sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <h2
                id="edit-service-title"
                className="font-semibold text-gray-900 dark:text-white"
              >
                Edit service
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Update the service name and availability.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          <UIInput
            label="Service name"
            name="name"
            type="text"
            placeholder="e.g. General consultation"
            leftIcon={<BriefcaseBusiness size={17} />}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            maxLength={100}
            disabled={saving}
          />

          <UISelect
            label="Status"
            name="isActive"
            options={[
              { label: "Active", value: "true" },
              { label: "Inactive", value: "false" },
            ]}
            value={isActive}
            onChange={(event) => setIsActive(event.target.value)}
            disabled={saving}
          />

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 dark:border-white/[0.07] sm:flex-row sm:justify-end">
            <UIButton
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </UIButton>
            <UIButton
              type="submit"
              loading={saving}
              disabled={!name.trim()}
              leftIcon={<Check size={17} />}
            >
              Save changes
            </UIButton>
          </div>
        </form>
      </section>
    </div>
  );
}

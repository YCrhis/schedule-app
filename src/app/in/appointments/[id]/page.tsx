import AppointmentDetails from "@/components/organisms/AppointmentDetails";
import { Suspense } from "react";

export default function AppointmentPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 dark:bg-[#100e14] sm:px-6">
      <Suspense fallback="loading">
        <AppointmentDetails />
      </Suspense>
    </main>
  );
}
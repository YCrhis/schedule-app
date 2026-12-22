import Header from "@/components/templates/Header";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appointments | Schedule App",
  description:
    "Create, view, and manage appointments. Organize meeting details, availability, schedules, and statuses in Schedule App.",
};

export default function UserLayout({
  children,
  modal
}: {
  children: React.ReactNode;
  modal: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback="loading">
      <Header
        userName="John Doe"
        userEmail="john.doe@example.com"
      />
      </Suspense>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {children}
        {modal}
      </main>
    </div>
  );
}
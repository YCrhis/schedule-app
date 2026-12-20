import { AppointmentDrawer } from "@/components/organisms/AppointmentDrawer";
import { redirect } from "next/navigation";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function AppointmentModalContent({
  params,
}: PageProps) {
  const { id } = await params;

  if (id === "new") {
    redirect("/in/new-appointment");
  }

  return <AppointmentDrawer appointmentId={id} />;
}

export default function AppointmentModalPage({
  params,
}: PageProps) {
  return (
    <Suspense fallback={<AppointmentLoading />}>
      <AppointmentModalContent params={params} />
    </Suspense>
  );
}

function AppointmentLoading() {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
      <div className="h-full w-full max-w-lg animate-pulse bg-white dark:bg-[#17151c]" />
    </div>
  );
}
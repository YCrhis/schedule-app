import { Suspense } from "react";
import AppointmentForm from "@/components/organisms/AppointmentForm";

type EditAppointmentPageProps = {
  params: Promise<{ id: string }>;
};

export default function EditAppointmentPage({
  params,
}: EditAppointmentPageProps) {
  return (
    <Suspense fallback={<EditAppointmentLoading />}>
      <EditAppointmentContent params={params} />
    </Suspense>
  );
}

async function EditAppointmentContent({ params }: EditAppointmentPageProps) {
  const { id } = await params;

  return <AppointmentForm mode="edit" appointmentId={id} />;
}

function EditAppointmentLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-[#0c0a12]">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Loading appointment editor...
      </p>
    </main>
  );
}

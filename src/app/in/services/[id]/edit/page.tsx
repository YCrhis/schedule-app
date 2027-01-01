import ServiceForm from "@/components/organisms/ServiceForm";
import { Suspense } from "react";

interface EditServicePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditServicePage({ params }: EditServicePageProps) {
  return (
    <Suspense fallback="Loading">
      <EditServiceContent params={params} />
    </Suspense>
  )
}

async function EditServiceContent({ params }: EditServicePageProps) {
  const { id } = await params;
  return <ServiceForm mode="edit" serviceId={id} />;
}
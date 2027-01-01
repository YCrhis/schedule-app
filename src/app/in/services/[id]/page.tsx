"use client";

import { useParams } from "next/navigation";
import ServiceForm from "@/components/organisms/ServiceForm";
import { Suspense } from "react";

interface EditServicePageProps {
  params: Promise<{ id: string }>;
}

export default function EditServicePage({ params }: EditServicePageProps) {
  return (<Suspense fallback="Loading">
    <EditServicePageContent params={params} />
  </Suspense>)
}

async function EditServicePageContent({ params }: EditServicePageProps) {
  const { id } = await params;
  return <ServiceForm mode="edit" serviceId={id} />;
}

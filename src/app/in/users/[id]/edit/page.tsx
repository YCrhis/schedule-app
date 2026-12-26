import UserForm from "@/components/organisms/UserForm";
import { Suspense } from "react";

interface EditUserPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditUserPage({ params }: EditUserPageProps) {
  const { id } = await params;
  return <Suspense fallback="Loading"><UserForm mode="edit" userId={id} /></Suspense>;
}

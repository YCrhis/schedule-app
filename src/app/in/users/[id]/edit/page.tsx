import UserForm from "@/components/organisms/UserForm";
import { Suspense } from "react";

interface EditUserPageProps {
  params: Promise<{ id: string }>;
}

export default function EditUserPage({ params }: EditUserPageProps) {
  return (
    <Suspense fallback="Loading">
      <EditUserContent params={params} />
    </Suspense>
  );
}

async function EditUserContent({ params }: EditUserPageProps) {
  const { id } = await params;
  return <UserForm mode="edit" userId={id} />;
}

import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "./auth/login/LoginForm";

export const metadata: Metadata = {
  title: "Schedule App | Sign In",
  description:
    "Sign in to manage appointments and keep your schedule organized.",
};

export default function Home() {
  return (
    <Suspense fallback="Loading ...">
      <LoginForm />
    </Suspense>
  );
}

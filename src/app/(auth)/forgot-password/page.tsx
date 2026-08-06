import type { Metadata } from "next";

import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Odzyskiwanie hasła",
  description: "Wyślij link do ustawienia nowego hasła w LinguaFlow.",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}

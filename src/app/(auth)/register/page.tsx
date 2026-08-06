import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Rejestracja",
  description: "Utwórz darmowe konto w LinguaFlow i zacznij tłumaczyć historie generowane przez AI.",
};

export default function RegisterPage() {
  return <RegisterForm googleEnabled={Boolean(process.env.AUTH_GOOGLE_ID)} />;
}

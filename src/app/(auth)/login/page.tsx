import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Zaloguj się",
  description: "Zaloguj się do LinguaFlow i kontynuuj naukę angielskiego.",
};

export default function LoginPage() {
  return <LoginForm googleEnabled={Boolean(process.env.AUTH_GOOGLE_ID)} />;
}

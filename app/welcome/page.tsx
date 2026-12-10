import type { Metadata } from "next";
import { WelcomeFlow } from "@/components/auth/welcome-flow";

export const metadata: Metadata = { title: "Masuk" };

export default function WelcomePage() {
  return <WelcomeFlow />;
}

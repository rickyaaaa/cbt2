import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";
import { RequireAuth } from "@/components/auth/require-auth";

export const metadata: Metadata = { title: "Akun" };

export default function AccountPage() {
  return <RequireAuth><AccountView /></RequireAuth>;
}

import type { Metadata } from "next";
import { ActivityTabs } from "@/components/activity/activity-tabs";
import { RequireAuth } from "@/components/auth/require-auth";

export const metadata: Metadata = { title: "Aktivitas" };

export default function ActivityPage() {
  return (
    <RequireAuth>
      <h1 className="sr-only">Aktivitas</h1>
      <ActivityTabs />
    </RequireAuth>
  );
}

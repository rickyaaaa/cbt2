import type { Metadata } from "next";
import { ChatAdmin } from "@/components/purchase/chat-admin";
import { PurchaseTabs } from "@/components/purchase/purchase-tabs";

export const metadata: Metadata = { title: "Pembelian" };

export default function PurchasePage() {
  return (
    <div className="pb-14">
      <h1 className="sr-only">Pembelian</h1>
      <PurchaseTabs />
      <ChatAdmin />
    </div>
  );
}

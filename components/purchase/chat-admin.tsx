import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/site";

export function ChatAdmin() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-20 classic:lg:bottom-6 mb-[env(safe-area-inset-bottom)]">
      <div className="app-width flex justify-end px-4">
        <a href={whatsappUrl} target="_blank" rel="noreferrer"
          className="pointer-events-auto inline-flex h-12 items-center classic:h-11 gap-2 rounded-full bg-success px-4 text-sm font-bold text-white shadow-lg">
          <MessageCircle className="size-5" aria-hidden /> Chat Admin
        </a>
      </div>
    </div>
  );
}

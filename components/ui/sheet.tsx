"use client";

import * as React from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  title,
  description,
  className,
  children,
}: {
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-black/45" />
      <Dialog.Content
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn(
          "mx-auto w-full max-w-[480px] fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-[20px] bg-card pb-[env(safe-area-inset-bottom)] focus:outline-none",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-2">
          <div>
            <Dialog.Title className="text-lg font-bold">{title}</Dialog.Title>
            {description && (
              <Dialog.Description className="text-sm text-muted-foreground">{description}</Dialog.Description>
            )}
          </div>
          <Dialog.Close aria-label="Tutup" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-muted">
            <X className="size-5" aria-hidden />
          </Dialog.Close>
        </div>
        <div className="overflow-y-auto px-4 pb-6">{children}</div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

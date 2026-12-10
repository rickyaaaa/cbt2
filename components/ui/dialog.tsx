"use client";

import * as React from "react";
import { Dialog as Primitive } from "radix-ui";

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;

export function DialogContent({ title, description, children }: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="fixed inset-0 z-40 bg-black/45" />
      <Primitive.Content className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-card bg-card p-5 focus:outline-none">
        <Primitive.Title className="text-lg font-bold">{title}</Primitive.Title>
        <Primitive.Description className="mt-1 text-sm text-muted-foreground">{description}</Primitive.Description>
        <div className="mt-4">{children}</div>
      </Primitive.Content>
    </Primitive.Portal>
  );
}

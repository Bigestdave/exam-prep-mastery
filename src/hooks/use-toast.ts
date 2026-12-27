import * as React from "react";
import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

type ToastInput = Omit<ToastProps, "id" | "open" | "onOpenChange"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

type ToastElement = HTMLElement;
type ToastFunction = ((text: string, action?: string, onAction?: (event: MouseEvent) => void, ms?: number, variant?: string) => ToastElement) & {
  dismiss: (target?: ToastElement) => void;
};

declare global {
  interface Window { toast: ToastFunction }
}

let count = 0;
const activeToasts = new Map<string, ToastElement>();

function textFrom(value: React.ReactNode): string {
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.map(textFrom).filter(Boolean).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(value)) return textFrom(value.props.children);
  return "";
}

function createToast(input: ToastInput, id: string) {
  const title = textFrom(input.title);
  const description = textFrom(input.description);
  const message = [title, description].filter(Boolean).join(" · ") || "Done";
  const action = input.action;
  const actionProps = action?.props as (React.PropsWithChildren<{ onClick?: React.MouseEventHandler<HTMLButtonElement> }>) | undefined;
  const actionLabel = actionProps ? textFrom(actionProps.children) : undefined;
  const element = window.toast(message, actionLabel, event => {
    actionProps?.onClick?.(event as unknown as React.MouseEvent<HTMLButtonElement>);
  }, 5000, input.variant === "destructive" ? "destructive" : "default");
  activeToasts.clear();
  activeToasts.set(id, element);

  return {
    id,
    dismiss: () => {
      const current = activeToasts.get(id);
      if (current) window.toast.dismiss(current);
      activeToasts.delete(id);
    },
    update: (next: ToastInput) => {
      const current = activeToasts.get(id);
      if (current) window.toast.dismiss(current);
      activeToasts.delete(id);
      return createToast(next, id);
    },
  };
}

function showToast(input: ToastInput) {
  return createToast(input, String(++count));
}

function useToast() {
  return { toast: showToast, dismiss: (id?: string) => {
    if (id) {
      const element = activeToasts.get(id);
      if (element) window.toast.dismiss(element);
      activeToasts.delete(id);
    } else {
      window.toast.dismiss();
      activeToasts.clear();
    }
  } };
}

export { useToast, showToast as toast };

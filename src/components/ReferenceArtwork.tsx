import { createElement, type ElementType, type ReactNode } from "react";
import {
  ReferenceBrand as BundledBrand,
  ReferenceBook as BundledBook,
  ReferenceScholar as BundledScholar,
} from "@/vendor/reference-landing.js";

type ArtworkElement = {
  type: ElementType;
  key: string | null;
  props: Record<string, unknown>;
};

// The supplied artwork was bundled with its own JSX runtime. Recreate its
// intrinsic SVG elements with the application's React runtime.
function toAppElement(value: unknown): ReactNode {
  if (Array.isArray(value)) return value.map(toAppElement);
  if (!value || typeof value !== "object" || !("type" in value) || !("props" in value)) return value as ReactNode;
  const element = value as ArtworkElement;
  const { children, ...props } = element.props;
  return createElement(element.type, { ...props, key: element.key ?? undefined },
    children === undefined ? undefined : toAppElement(children));
}

export function ReferenceBrand(props: { onClick: () => void }) {
  return toAppElement(BundledBrand(props));
}
export function ReferenceBook(props: { index: number }) {
  return toAppElement(BundledBook(props));
}
export function ReferenceScholar(props: { pose?: string; className?: string }) {
  return toAppElement(BundledScholar(props));
}

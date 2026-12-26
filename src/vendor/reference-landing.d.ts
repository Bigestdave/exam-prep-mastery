type LandingProps = {
  catalogue: unknown[];
  enter: (mode: string, question?: string, save?: boolean) => void;
  profile: unknown;
  shared: null;
  resume: boolean;
};
declare function mountLanding(element: HTMLElement, props: LandingProps): {
  update: (props: LandingProps) => void;
  unmount: () => void;
};
export default mountLanding;
export function mountReferenceStudy(element: HTMLElement, initial: object): {
  update: (props: object) => void;
  unmount: () => void;
};
import type { ReactElement } from "react";
export function ReferenceScholar(props: { pose?: string; className?: string }): ReactElement;
export function ReferenceBook(props: { index: number }): ReactElement;
export function ReferenceBrand(props: { onClick: () => void }): ReactElement;

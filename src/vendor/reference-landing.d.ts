type LandingProps = {
  catalogue: unknown[];
  enter: (mode: string, question?: string, save?: boolean) => void;
  profile: null;
  shared: null;
  resume: boolean;
};
declare function mountLanding(element: HTMLElement, props: LandingProps): {
  update: (props: LandingProps) => void;
  unmount: () => void;
};
export default mountLanding;
import type { ReactElement } from "react";
export function ReferenceScholar(props: { pose?: string; className?: string }): ReactElement;
export function ReferenceBook(props: { index: number }): ReactElement;
export function ReferenceBrand(props: { onClick: () => void }): ReactElement;

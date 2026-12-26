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

import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export function LegacyAuthFrame({ children }: { children: ReactNode }) {
  return <div className="legacy-auth">
    <header className="auth-header">
      <Link className="app-brand" to="/"><span className="app-brand-icon"><img src="/lcu-prep-mark.svg" alt="" /></span><span>LCU Prep</span></Link>
    </header>
    {children}
  </div>;
}

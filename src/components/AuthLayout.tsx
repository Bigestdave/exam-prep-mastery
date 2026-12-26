import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, X } from "lucide-react";

export function AuthLayout({ title, description, step, steps = 1, children }: {
  title: string; description: string; step?: number; steps?: number; children: ReactNode;
}) {
  return (
    <div className="auth-layout">
      <header className="auth-header">
        <Link className="app-brand" to="/"><span className="app-brand-icon"><img src="/lcu-prep-mark.svg" alt="" /></span><span>LCU Prep</span></Link>
        <Link className="student-icon-button" to="/" aria-label="Back to home"><X size={20} /></Link>
      </header>
      <main className="auth-main">
        <div className="auth-symbol" aria-hidden="true"><GraduationCap size={36} strokeWidth={1.8} /></div>
        <h1>{title}</h1>
        <p className="auth-description">{description}</p>
        {children}
      </main>
      {steps > 1 && <div className="auth-steps" aria-label={`Step ${step || 1} of ${steps}`}>
        {Array.from({ length: steps }, (_, i) => <span key={i} className={i < (step || 1) ? "filled" : ""} />)}
      </div>}
    </div>
  );
}

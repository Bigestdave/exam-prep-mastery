import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { ReferenceBrand, ReferenceScholar } from "@/components/ReferenceArtwork";

export function AuthLayout({ title, description, step, steps = 1, children }: {
  title: string; description: string; step?: number; steps?: number; children: ReactNode;
}) {
  const navigate = useNavigate();
  return <div className="lcu-reference"><div className="lcu" data-theme="light">
    <div className="auth-page">
      <header className="auth-head">
        <ReferenceBrand onClick={() => navigate("/")} />
        <Link className="icon-btn" to="/" aria-label="Back to home"><X size={20} /></Link>
      </header>
      <main className="auth-main"><div className="auth-frame">
        <div className="auth-stage">
          <div className="auth-art"><ReferenceScholar pose={step === 2 ? "mail" : title === "Create your account" ? "hello" : "book"} /></div>
          <div className="auth-intro"><h1>{title}</h1><p>{description}</p></div>
          {children}
        </div>
      </div></main>
      {steps > 1 && <div className="auth-progress" aria-label={`Step ${step || 1} of ${steps}`}>
        {Array.from({ length: steps }, (_, i) => <span key={i} className={i < (step || 1) ? "filled" : ""} />)}
      </div>}
    </div>
  </div></div>;
}

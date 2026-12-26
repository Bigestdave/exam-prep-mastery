import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setBusy(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + "/reset-password" });
      if (error) { toast({ title: "Unable to send reset link", description: error.message, variant: "destructive" }); return; }
      setSent(true);
    } finally { setBusy(false); }
  }
  return <AuthLayout title={sent ? "Check your email" : "Forgot password?"}
    description={sent ? "A reset link was sent to " + email + "." : "Enter your email to request a password reset link."}>
    {sent ? <p className="auth-alternate"><Link to="/login"><ArrowLeft size={16} /> Back to sign in</Link></p> :
      <form className="auth-form" onSubmit={submit}>
        <label>Email address<input type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} /></label>
        <button className="student-button" disabled={busy}>{busy ? "Sending…" : "Send reset link"} <ArrowRight size={17} /></button>
        <Link className="student-text-link" to="/login"><ArrowLeft size={16} /> Back to sign in</Link>
      </form>}
  </AuthLayout>;
}

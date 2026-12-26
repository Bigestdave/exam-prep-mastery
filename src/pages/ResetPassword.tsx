import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [valid, setValid] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.substring(1));
    if (hash.get("access_token") || hash.get("type") === "recovery") { setValid(true); return; }
    void supabase.auth.getSession().then(({ data }) => {
      setValid(!!data.session);
      if (!data.session) navigate("/forgot-password", { replace: true });
    });
  }, [navigate]);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 6 || password !== confirm) {
      toast({ title: "Check your password", description: "Use at least six characters and make sure both entries match.", variant: "destructive" }); return;
    }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) { toast({ title: "Unable to update password", description: error.message, variant: "destructive" }); return; }
      setDone(true);
    } finally { setBusy(false); }
  }
  return <AuthLayout title={done ? "Password updated" : "Create a new password"}
    description={done ? "Your password has been updated." : "Choose a password with at least six characters."}>
    {valid === null ? <p className="form-caption">Checking your link…</p> : done ?
      <Link className="btn btn-ink wide" to="/login">Sign in <ArrowRight size={17} /></Link> :
      <form className="auth-form" onSubmit={submit}>
        <label>New password<input type="password" required autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} /></label>
        <label>Confirm password<input type="password" required autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} /></label>
        <button className="student-button" disabled={busy}>{busy ? "Updating…" : "Update password"} <ArrowRight size={17} /></button>
      </form>}
  </AuthLayout>;
}

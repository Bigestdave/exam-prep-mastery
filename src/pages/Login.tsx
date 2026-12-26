import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") || "/dashboard";
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await login(email, password);
      if (error) {
        toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
        return;
      }
      navigate(redirect);
    } finally { setBusy(false); }
  }
  return <AuthLayout title="Welcome back" description="Sign in to continue studying.">
    <GoogleSignInButton />
    <div className="auth-divider"><span>or</span></div>
    <form className="auth-form" onSubmit={submit}>
      <label>Email address<input type="email" autoComplete="email" required placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} /></label>
      <label><span className="auth-label-row">Password <Link to="/forgot-password">Forgot password?</Link></span>
        <span className="auth-password"><input type={show ? "text" : "password"} autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
        </span>
      </label>
      <button className="student-button" disabled={busy} type="submit">{busy ? "Signing in…" : "Sign in"} <ArrowRight size={18} /></button>
    </form>
    <p className="auth-alternate">New to LCU Prep? <Link to={"/signup" + (params.toString() ? "?" + params.toString() : "")}>Create an account</Link></p>
  </AuthLayout>;
}

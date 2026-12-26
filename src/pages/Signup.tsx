import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { levels } from "@/data/courses";
import { facultyCategories } from "@/data/departments";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ email: "", password: "", confirm: "", fullName: "", faculty: "", level: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const { signup } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  function field(key: keyof typeof form, value: string) { setForm(current => ({ ...current, [key]: value })); }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      if (form.password.length < 6 || form.password !== form.confirm) {
        toast({ title: "Check your password", description: "Use at least six characters and make sure both passwords match.", variant: "destructive" });
        return;
      }
      setStep(3);
      return;
    }
    if (!form.faculty || !form.level) return;
    setBusy(true);
    try {
      const { error } = await signup({ email: form.email, password: form.password, fullName: form.fullName, faculty: form.faculty, level: form.level });
      if (error) {
        toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
        return;
      }
      toast({ title: "Account created", description: "Check your email if confirmation is required." });
      navigate(params.get("redirect") || "/dashboard");
    } finally { setBusy(false); }
  }
  return <AuthLayout title={step === 1 ? "Create your account" : step === 2 ? "Choose a password" : "Your study details"}
    description={step === 1 ? "Get started with your LCU Prep account." : step === 2 ? "Use at least six characters." : "Choose your department and level to find your courses."}
    step={step} steps={3}>
    {step === 1 && <><GoogleSignInButton /><div className="auth-divider"><span>or</span></div></>}
    <form className="auth-form" onSubmit={submit}>
      {step === 1 && <>
        <label>Email address<input type="email" autoComplete="email" required placeholder="you@example.com" value={form.email} onChange={e => field("email", e.target.value)} /></label>
      </>}
      {step === 2 && <>
        <label>Password<span className="auth-password"><input type={show ? "text" : "password"} autoComplete="new-password" required value={form.password} onChange={e => field("password", e.target.value)} />
          <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
        </span></label>
        <label>Confirm password<input type={show ? "text" : "password"} autoComplete="new-password" required value={form.confirm} onChange={e => field("confirm", e.target.value)} /></label>
      </>}
      {step === 3 && <>
        <label>Full name<input autoComplete="name" required value={form.fullName} onChange={e => field("fullName", e.target.value)} /></label>
        <label>Department<select required value={form.faculty} onChange={e => field("faculty", e.target.value)}>
          <option value="">Select your department</option>
          {facultyCategories.map(category => <optgroup key={category.name} label={category.name}>
            {category.departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
          </optgroup>)}
        </select></label>
        <label>Level<select required value={form.level} onChange={e => field("level", e.target.value)}>
          <option value="">Select your level</option>{levels.map(level => <option key={level}>{level}</option>)}
        </select></label>
      </>}
      <button className="student-button" disabled={busy} type="submit">{busy ? "Creating account…" : step < 3 ? "Continue" : "Create account"} <ArrowRight size={18} /></button>
      {step > 1 && <button className="student-text-link" type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Back</button>}
    </form>
    {step === 1 && <p className="auth-alternate">Already have an account? <Link to={"/login" + (params.toString() ? "?" + params.toString() : "")}>Sign in</Link></p>}
  </AuthLayout>;
}

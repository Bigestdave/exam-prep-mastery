import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Send } from "lucide-react";
import { z } from "zod";
import { StudyFrame, StudyHeader } from "@/components/StudyFrame";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  courseCode: z.string().trim().min(1).max(20),
  courseName: z.string().trim().min(1).max(100),
  department: z.string().trim().min(1).max(100),
  courseRepName: z.string().trim().min(1).max(100),
  courseRepPhone: z.string().trim().min(1).max(20).regex(/^[0-9+\-\s()]+$/),
});
const fields = [
  ["courseCode", "Course code", "e.g. GST 111"],
  ["courseName", "Course name", "e.g. Communication in English"],
  ["department", "Department", "Your department"],
  ["courseRepName", "Course rep name", "Full name"],
  ["courseRepPhone", "Course rep phone", "Phone number"],
] as const;

export default function RequestCourse() {
  const { user, profile, isLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [form, setForm] = useState({ courseCode: "", courseName: "", department: "", courseRepName: "", courseRepPhone: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [invalid, setInvalid] = useState<string[]>([]);
  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  useEffect(() => { if (profile?.faculty) setForm(current => ({ ...current, department: current.department || profile.faculty || "" })); }, [profile?.faculty]);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) { setInvalid(result.error.issues.map(issue => String(issue.path[0]))); return; }
    setInvalid([]); setBusy(true);
    try {
      const { data, error } = await supabase.functions.invoke("notify-course-request", { body: result.data });
      if (error || !data?.success) throw error || new Error(data?.error || "Request could not be sent.");
      setDone(true);
    } catch (error) {
      toast({ title: "Submission failed", description: error instanceof Error ? error.message : "Please try again.", variant: "destructive" });
    } finally { setBusy(false); }
  }
  if (!user) return null;
  return <StudyFrame><StudyHeader /><main className="study-single request-study">
    <Link className="bare study-back" to="/dashboard"><ArrowLeft size={17} /> Your courses</Link>
    {done ? <><Check size={30} /><h1>Course request received</h1><p className="form-caption">Your request has been submitted.</p>
      <Link className="btn btn-ink" to="/dashboard">Back to courses</Link></> : <>
      <h1>Request a course</h1><p className="form-caption">Tell us which course you would like to see added.</p>
      <form className="study-form" onSubmit={submit}>
        {fields.map(([key, label, placeholder]) => <label key={key}>{label}
          <input required className="study-input" value={form[key]} placeholder={placeholder} aria-invalid={invalid.includes(key)}
            onChange={e => setForm(current => ({ ...current, [key]: e.target.value }))} />
          {invalid.includes(key) && <span className="field-error">Please check this field.</span>}
        </label>)}
        <button className="btn btn-ink" type="submit" disabled={busy}>{busy ? "Submitting…" : "Submit request"} <Send size={17} /></button>
      </form>
    </>}
  </main></StudyFrame>;
}

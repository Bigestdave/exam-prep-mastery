import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AuthLayout } from "@/components/AuthLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { facultyCategories } from "@/data/departments";
import { levels } from "@/data/courses";
import { supabase } from "@/integrations/supabase/client";

export default function Onboarding() {
  const { user, profile, isLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [faculty, setFaculty] = useState("");
  const [level, setLevel] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (isLoading) return;
    if (!user) navigate("/login", { replace: true });
    else if (profile?.faculty && profile.level) navigate("/dashboard", { replace: true });
  }, [isLoading, user, profile, navigate]);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!user || !faculty || !level) return;
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ faculty, level }).eq("id", user.id);
    setBusy(false);
    if (error) { toast({ title: "Couldn't save study details", description: "Please try again.", variant: "destructive" }); return; }
    window.location.replace("/dashboard");
  }
  return <AuthLayout title="Your study details" description="Choose your department and level to find your courses." step={3} steps={3}>
    <form className="auth-form" onSubmit={submit}>
      <label>Department<select required value={faculty} onChange={e => setFaculty(e.target.value)}>
        <option value="">Select your department</option>
        {facultyCategories.map(category => <optgroup key={category.name} label={category.name}>
          {category.departments.map(dept => <option key={dept}>{dept}</option>)}
        </optgroup>)}
      </select></label>
      <label>Level<select required value={level} onChange={e => setLevel(e.target.value)}>
        <option value="">Select your level</option>{levels.map(item => <option key={item}>{item}</option>)}
      </select></label>
      <button className="student-button" disabled={busy}>{busy ? "Saving…" : "Continue to dashboard"} <ArrowRight size={18} /></button>
    </form>
  </AuthLayout>;
}

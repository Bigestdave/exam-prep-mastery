import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { supabase } from "@/integrations/supabase/client";
import mountLanding from "@/vendor/reference-landing.js";
import samples from "@/vendor/reference-samples.json";

type Preview = {
  slug: string;
  code: string;
  title: string;
  dept: string;
  level: string;
  questions: { prompt: string; answer: string; marks: number }[];
};

export default function ReferenceLanding() {
  const host = useRef<HTMLDivElement>(null);
  const mounted = useRef<ReturnType<typeof mountLanding> | null>(null);
  const { user, profile, isLoading } = useAuth();
  const { courses } = useCourses();
  const navigate = useNavigate();
  const [previews, setPreviews] = useState<Preview[]>([]);
  const previewCourses = useMemo(
    () => [...courses].sort((a, b) => Number(b.faculty === "IRM") - Number(a.faculty === "IRM")).slice(0, 3),
    [courses]
  );

  useEffect(() => {
    if (!previewCourses.length) return;
    let active = true;
    const load = async () => {
      const { data, error } = await supabase.from("course_questions")
        .select("course_id, question_index, question_text, answer_text")
        .in("course_id", previewCourses.map(c => c.id))
        .eq("status", "published").eq("question_index", 0);
      if (!active || error || !data) return;
      setPreviews(previewCourses.flatMap(c => {
        const q = data.find(row => row.course_id === c.id);
        return q?.question_text && q?.answer_text ? [{
          slug: c.id, code: c.code, title: c.title, dept: c.faculty, level: c.level,
          questions: [{ prompt: q.question_text, answer: q.answer_text, marks: 0 }]
        }] : [];
      }));
    };
    void load();
    return () => { active = false; };
  }, [previewCourses]);

  useEffect(() => {
    if (!isLoading && user && profile) {
      navigate(profile.faculty && profile.level ? "/dashboard" : "/onboarding", { replace: true });
    }
  }, [isLoading, user, profile, navigate]);

  const catalogue = useMemo(() => previews.length ? previews : samples.map(s => ({
    ...s, title: s.title + " (sample)"
  })), [previews]);
  const enter = useCallback((mode: string, question?: string, save?: boolean) => {
    if (user) { navigate("/dashboard"); return; }
    const slug = question?.split("/")[0];
    const course = save ? previews.find(c => c.slug === slug) : undefined;
    const redirect = course ? "?redirect=" + encodeURIComponent("/course/" + course.slug + "/answer/0") : "";
    navigate((mode === "sign-in" ? "/login" : "/signup") + redirect);
  }, [navigate, previews, user]);

  const props = useMemo(() => ({ catalogue, enter, profile: null, shared: null, resume: false }), [catalogue, enter]);
  useEffect(() => {
    if (!host.current) return;
    const instance = mountLanding(host.current, props);
    mounted.current = instance;
    return () => { instance.unmount(); mounted.current = null; };
    // The separate reference renderer is mounted once and receives updates below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { mounted.current?.update(props); }, [props]);

  return <div className="lcu-reference"><div ref={host} /></div>;
}

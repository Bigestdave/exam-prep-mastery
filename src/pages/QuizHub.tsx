import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { StudyFrame } from "@/components/StudyFrame";
import { ReferenceBook } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useSemesterReadiness } from "@/hooks/useQuizData";
import { calcSemesterReadiness, getTier } from "@/lib/readinessTiers";
import { supabase } from "@/integrations/supabase/client";

export default function QuizHub() {
  const { user, profile, purchases, isLoading: authLoading } = useAuth();
  const { courses, isLoading: coursesLoading } = useCourses();
  const navigate = useNavigate();
  const semester = useMemo(() => courses.filter(c => c.isCurrent && c.faculty === profile?.faculty && c.level === profile?.level),
    [courses, profile?.faculty, profile?.level]);
  const [quizIds, setQuizIds] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => { if (!authLoading && !user) navigate("/login", { replace: true }); }, [authLoading, user, navigate]);
  useEffect(() => {
    if (coursesLoading || authLoading) return;
    let active = true;
    if (!semester.length) { setQuizIds([]); return; }
    void supabase.rpc("get_courses_with_quizzes", { p_course_ids: semester.map(c => c.id) }).then(({ data, error }) => {
      if (!active) return;
      setFailed(!!error); setQuizIds((data || []).map(row => row.course_id));
    });
    return () => { active = false; };
  }, [semester, coursesLoading, authLoading]);
  const enabled = semester.filter(c => quizIds?.includes(c.id));
  const ids = enabled.map(c => c.id);
  const { readiness, isLoading: readinessLoading } = useSemesterReadiness(user?.id, ids);
  const total = calcSemesterReadiness(ids, readiness);
  if (!authLoading && !user) return null;
  return <StudyFrame>
    <header className="reader-head"><div className="reader-bar">
      <Link className="icon-btn" to="/dashboard" aria-label="Back to courses"><ArrowLeft size={21} /></Link>
      <div className="reader-switch"><strong>Quizzes</strong><small>{profile?.faculty} · {profile?.level}</small></div>
    </div></header>
    <main className="study-single">
      <section className="focus-sheet quiz-readiness">
        <p className="book-meta">Semester readiness</p>
        <h1>{total}%</h1>
        <p className="form-caption">Readiness is based on your best quiz results across this semester.</p>
        <div className="readiness-track">{enabled.map(c => <span key={c.id} title={c.code + ": " + (readiness.get(c.id) ?? 0) + "%"}
          style={{ background: getTier(readiness.get(c.id) ?? 0).ringHsl }} />)}</div>
      </section>
      <div className="library-top"><h2>Course quizzes</h2></div>
      {authLoading || coursesLoading || quizIds === null || readinessLoading ? <p className="form-caption">Loading quizzes…</p>
        : failed ? <p className="form-caption">Quizzes could not be loaded. Refresh to try again.</p>
          : enabled.length ? enabled.map((c, i) => <Link className="course-row" key={c.id} to={`/course/${c.id}/quiz`}>
            <ReferenceBook index={i % 3} /><span className="course-copy">
              <span className="book-meta">{c.code} · {purchases.includes(c.id) ? getTier(readiness.get(c.id) ?? 0).label : "Free preview"}</span>
              <strong>{c.title}</strong></span><ChevronRight size={17} />
          </Link>) : <p className="form-caption">Quizzes are being prepared for your courses.</p>}
    </main>
  </StudyFrame>;
}

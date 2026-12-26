import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Bookmark, Lock, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useStudyProgress } from "@/hooks/useStudyProgress";
import { supabase } from "@/integrations/supabase/client";

export default function Dashboard() {
  const { user, profile, isLoading, purchases } = useAuth();
  const { courses, isLoading: coursesLoading } = useCourses();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const visible = courses.filter(c => c.faculty === profile?.faculty && c.level === profile?.level);
  const ids = visible.map(c => c.id).join(",");

  useEffect(() => {
    if (isLoading) return;
    if (!user) navigate("/login", { replace: true });
    else if (profile && (!profile.faculty || !profile.level)) navigate("/onboarding", { replace: true });
  }, [isLoading, user, profile, navigate]);

  useEffect(() => {
    if (!ids) { setCounts({}); return; }
    let active = true;
    void supabase.rpc("get_course_question_counts", { p_course_ids: ids.split(",") })
      .then(({ data }) => {
        if (!active || !Array.isArray(data)) return;
        setCounts(Object.fromEntries(data.map((row: { course_id: string; question_count: number }) => [row.course_id, row.question_count])));
      });
    return () => { active = false; };
  }, [ids]);

  const last = progress.last;
  const canResume = last && visible.some(c => c.id === last.courseId) && (last.index === 0 || purchases.includes(last.courseId));
  if (!isLoading && !user) return null;
  return (
    <div className="student-page">
      <Header isLoggedIn userName={profile?.full_name || ""} />
      <main className="student-layout">
        <section className="student-feature">
          <p className="student-eyebrow">Your semester</p>
          <h1>{profile?.full_name?.split(" ")[0] ? "Hello, " + profile.full_name.split(" ")[0] + "." : "Your study space."}</h1>
          <p className="student-muted">{profile?.faculty || "Department"} · {profile?.level || "Level"}</p>
          {canResume && last ? (
            <div className="student-resume">
              <span className="student-eyebrow"><BookOpen size={16} /> Continue reading</span>
              <h2>{last.prompt}</h2>
              <p className="student-muted">{last.code} · Question {last.index + 1}</p>
              <Link className="student-button" to={`/course/${last.courseId}/answer/${last.index}`}>Continue reading <ArrowRight size={18} /></Link>
            </div>
          ) : (
            <div className="student-resume">
              <span className="student-eyebrow"><Sparkles size={16} /> Study space</span>
              <h2>Pick up a course.</h2>
              <p className="student-muted">Explore your semester’s courses and read the first answer for free.</p>
              {visible[0] && <Link className="student-button" to={`/course/${visible[0].id}`}>Explore a course <ArrowRight size={18} /></Link>}
            </div>
          )}
          <Link className="student-text-link" to="/saved"><Bookmark size={17} /> Saved questions · {progress.saved.length}</Link>
        </section>
        <section className="student-courses">
          <div className="student-section-head">
            <h2>Your courses</h2>
            <span>{visible.length} courses</span>
          </div>
          {isLoading || coursesLoading ? <p className="student-muted">Loading courses…</p> : visible.length ? (
            <div className="student-course-list">
              {visible.map(c => (
                <Link key={c.id} className="student-course" to={`/course/${c.id}`}>
                  <span className="student-course-icon"><BookOpen size={21} /></span>
                  <span className="student-course-copy">
                    <span className="student-eyebrow">{c.code}</span>
                    <strong>{c.title}</strong>
                    <small>{counts[c.id] ? counts[c.id] + " questions · " : ""}{purchases.includes(c.id) ? "Unlocked" : "Free preview"}</small>
                  </span>
                  {purchases.includes(c.id) ? <ArrowRight size={18} /> : <Lock size={17} />}
                </Link>
              ))}
            </div>
          ) : (
            <div className="student-empty">
              <p>No courses are available for your department and level yet.</p>
              <Link className="student-text-link" to="/request-course">Request a course <ArrowRight size={17} /></Link>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

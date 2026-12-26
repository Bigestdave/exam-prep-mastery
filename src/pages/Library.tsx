import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Bookmark } from "lucide-react";
import { Header } from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useStudyProgress } from "@/hooks/useStudyProgress";

export default function Library() {
  const { user, profile, isLoading, purchases } = useAuth();
  const { courses, isLoading: coursesLoading } = useCourses();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  const owned = courses.filter(c => purchases.includes(c.id));
  if (!isLoading && !user) return null;
  return <div className="student-page">
    <Header isLoggedIn userName={profile?.full_name || ""} />
    <main className="student-narrow">
      <p className="student-eyebrow">Study collection</p>
      <h1>My library</h1>
      <p className="student-muted">Your unlocked courses and saved questions.</p>
      <Link className="student-text-link library-saved" to="/saved"><Bookmark size={17} /> Saved questions · {progress.saved.length} <ArrowRight size={16} /></Link>
      <div className="student-section-head"><h2>Unlocked courses</h2></div>
      {isLoading || coursesLoading ? <p className="student-muted">Loading courses…</p> : owned.length ?
        <div className="student-course-list">{owned.map(c => <Link className="student-course" key={c.id} to={"/course/" + c.id}>
          <span className="student-course-icon"><BookOpen size={21} /></span>
          <span className="student-course-copy"><span className="student-eyebrow">{c.code}</span><strong>{c.title}</strong><small>{c.faculty} · {c.level}</small></span>
          <ArrowRight size={18} />
        </Link>)}</div> :
        <div className="student-empty"><p>Your unlocked courses will appear here.</p>
          <Link className="student-text-link" to="/dashboard">Browse courses <ArrowRight size={17} /></Link>
        </div>}
    </main>
  </div>;
}

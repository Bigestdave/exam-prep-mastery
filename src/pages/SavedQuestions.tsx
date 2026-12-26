import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Bookmark, Trash2 } from "lucide-react";
import { Header } from "@/components/Header";
import { useAuth } from "@/contexts/AuthContext";
import { useStudyProgress } from "@/hooks/useStudyProgress";

export default function SavedQuestions() {
  const { user, profile, isLoading } = useAuth();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  if (!user) return null;
  return (
    <div className="student-page">
      <Header isLoggedIn userName={profile?.full_name || ""} />
      <main className="student-narrow">
        <p className="student-eyebrow">Revision</p>
        <h1>Saved questions</h1>
        <p className="student-muted">{progress.syncStatus === "offline"
          ? "Saved on this device. Cloud sync will retry when you reconnect."
          : progress.syncStatus === "synced" ? "Your bookmarks sync across your devices." : "Syncing your bookmarks…"}</p>
        {progress.saved.length ? <><Link className="student-button revision-start" to="/saved/revise">Start revision <ArrowRight size={17} /></Link><div className="student-course-list">
          {progress.saved.map(mark => (
            <div key={mark.courseId + ":" + mark.index} className="student-course">
              <span className="student-course-icon"><Bookmark size={20} /></span>
              <Link className="student-course-copy" to={`/course/${mark.courseId}/answer/${mark.index}`}>
                <span className="student-eyebrow">{mark.code} · Question {mark.index + 1}</span>
                <strong>{mark.prompt}</strong>
              </Link>
              <button className="student-icon-button" type="button" aria-label="Remove saved question" onClick={() => progress.toggle(mark)}><Trash2 size={18} /></button>
            </div>
          ))}
        </div></> : <div className="student-empty">
          <p>Save a question while reading to find it here.</p>
          <Link className="student-text-link" to="/dashboard">Browse courses <ArrowRight size={17} /></Link>
        </div>}
      </main>
    </div>
  );
}

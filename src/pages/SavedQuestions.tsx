import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Bookmark } from "lucide-react";
import { StudyFrame, StudyHeader } from "@/components/StudyFrame";
import { useAuth } from "@/contexts/AuthContext";
import { useStudyProgress } from "@/hooks/useStudyProgress";

export default function SavedQuestions() {
  const { user, isLoading } = useAuth();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  if (!user) return null;
  return <StudyFrame><StudyHeader />
    <main className="study-single">
      <p className="book-meta">Revision</p><h1>Saved questions</h1>
      <p className="form-caption">{progress.syncStatus === "offline" ? "Saved on this device. Sync will retry when you reconnect."
        : progress.syncStatus === "loading" || progress.syncStatus === "syncing" ? "Syncing your bookmarks…" : "Open a question or revise with answers hidden."}</p>
      {progress.saved.length ? <>
        <Link className="btn btn-ink" to="/saved/revise">Start revision <ArrowRight size={17} /></Link>
        <div className="saved-study-list">{progress.saved.map(mark => <div className="saved-item" key={mark.courseId + ":" + mark.index}>
          <Link className="saved-item-body" to={`/course/${mark.courseId}/answer/${mark.index}`}>
            <span className="book-meta">{mark.code} · Question {mark.index + 1}</span><span>{mark.prompt}</span>
          </Link>
          <button className="icon-btn bookmark-btn marked" aria-label="Remove saved question" onClick={() => progress.toggle(mark)}>
            <Bookmark size={20} fill="currentColor" />
          </button>
        </div>)}</div>
      </> : <p className="form-caption">Tap the bookmark on a question to save it here.</p>}
    </main>
  </StudyFrame>;
}

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";
import { StudyFrame } from "@/components/StudyFrame";
import { ReferenceScholar } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useCourseQuestions } from "@/hooks/useCourseQuestions";
import { type StudyMark, useStudyProgress } from "@/hooks/useStudyProgress";
import { AnswerText } from "@/pages/AnswerView";
import { renderWithMath } from "@/lib/renderWithMath";

function RevisionSession({ marks }: { marks: StudyMark[] }) {
  const [position, setPosition] = useState(0);
  const [shown, setShown] = useState(false);
  const mark = marks[position];
  const { questions, isLoading } = useCourseQuestions(mark?.courseId);
  const question = questions.find(q => q.course_id === mark?.courseId && q.question_index === mark?.index);
  if (!mark) return <StudyFrame><main className="study-single revision-done">
    <ReferenceScholar /><h1>Revision complete</h1><p className="form-caption">You reviewed {marks.length} saved questions.</p>
    <Link className="btn btn-ink" to="/saved">Back to saved questions <ArrowRight size={17} /></Link>
  </main></StudyFrame>;
  return <StudyFrame><div className="reading-room">
    <header className="reader-head"><div className="reader-bar">
      <Link className="icon-btn" to="/saved" aria-label="Pause revision"><ArrowLeft size={21} /></Link>
      <div className="reader-switch"><strong>Revision</strong><small>{mark.code}</small></div>
    </div></header>
    <main className="reader-body">
      <p className="book-meta">Question {position + 1} of {marks.length}</p>
      <h1>{renderWithMath(question?.question_text || mark.prompt)}</h1>
      {shown && question ? <div className="reading-answer"><AnswerText text={question.answer_text || "An answer is not available yet."} /></div>
        : <div className="recall"><ReferenceScholar pose="think" /><p>{isLoading ? "Loading answer…" : !question ? "This question is unavailable." : "Try answering from memory."}</p></div>}
    </main>
    <footer className="reader-foot"><div className="reader-bar">
      <button className="bare" disabled={!question} onClick={() => setShown(!shown)}>{shown ? <EyeOff size={17} /> : <Eye size={17} />}{shown ? "Hide answer" : "Show answer"}</button>
      <button className="btn btn-ink" onClick={() => { setPosition(position + 1); setShown(false); window.scrollTo(0, 0); }}>
        {position === marks.length - 1 ? "Finish" : "Next question"} <ArrowRight size={17} />
      </button>
    </div></footer>
  </div></StudyFrame>;
}

export default function SavedRevision() {
  const { user, isLoading, purchases } = useAuth();
  const { courses, isLoading: coursesLoading } = useCourses();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  const [marks, setMarks] = useState<StudyMark[] | null>(null);
  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  useEffect(() => {
    if (!coursesLoading && progress.syncStatus !== "loading" && marks === null)
      setMarks(progress.saved.filter(mark => courses.some(c => c.id === mark.courseId) && (mark.index === 0 || purchases.includes(mark.courseId))));
  }, [coursesLoading, courses, progress.saved, progress.syncStatus, marks, purchases]);
  if (!user || isLoading || coursesLoading || marks === null) return <StudyFrame><main className="study-single">Loading revision…</main></StudyFrame>;
  if (!marks.length) return <StudyFrame><main className="study-single"><h1>No saved questions</h1>
    <Link className="bare" to="/saved"><ArrowLeft size={17} /> Back to saved questions</Link></main></StudyFrame>;
  return <RevisionSession marks={marks} />;
}

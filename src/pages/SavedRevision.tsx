import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useCourseQuestions } from "@/hooks/useCourseQuestions";
import { type StudyMark, useStudyProgress } from "@/hooks/useStudyProgress";
import { AnswerText } from "@/pages/AnswerView";
import { Header } from "@/components/Header";

function RevisionSession({ marks }: { marks: StudyMark[] }) {
  const [position, setPosition] = useState(0);
  const [visible, setVisible] = useState(false);
  const mark = marks[position];
  const { questions, isLoading, error } = useCourseQuestions(mark?.courseId);
  const question = questions.find(q => q.question_index === mark?.index);
  if (!mark) return <main className="student-narrow">
    <p className="student-eyebrow">Revision</p><h1>Revision complete.</h1>
    <p className="student-muted">You reviewed {marks.length} saved questions.</p>
    <Link className="student-button" to="/saved">Back to saved questions <ArrowRight size={17} /></Link>
  </main>;
  return <div className="student-page reader-page">
    <header className="reader-header"><div className="reader-header-inner">
      <Link className="student-icon-button" to="/saved" aria-label="Back to saved questions"><ArrowLeft size={20} /></Link>
      <div className="reader-course-title"><strong>Revision</strong><span>{mark.code}</span></div>
    </div></header>
    <main className="reader-content">
      <p className="reader-meta">Question {position + 1} of {marks.length}</p>
      {isLoading ? <p className="student-muted">Loading question…</p> : error || !question
        ? <p className="student-muted">This question is currently unavailable.</p>
        : <>
          <h1>{question.question_text}</h1>
          {visible ? <AnswerText text={question.answer_text || "An answer is not available yet."} /> :
            <div className="reader-recall"><BookOpen size={24} /><p>Try answering from memory.</p></div>}
        </>}
    </main>
    <footer className="reader-footer"><div className="reader-footer-inner">
      <button className="student-text-link" disabled={!question} onClick={() => setVisible(!visible)}>
        {visible ? <EyeOff size={17} /> : <Eye size={17} />}{visible ? "Hide answer" : "Show answer"}
      </button>
      <button className="student-button" onClick={() => { setPosition(position + 1); setVisible(false); window.scrollTo(0, 0); }}>
        {position === marks.length - 1 ? "Finish" : "Next question"} <ArrowRight size={17} />
      </button>
    </div></footer>
  </div>;
}

export default function SavedRevision() {
  const { user, profile, isLoading, purchases } = useAuth();
  const { courses, isLoading: coursesLoading } = useCourses();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  const marks = progress.saved.filter(mark =>
    courses.some(c => c.id === mark.courseId) && (mark.index === 0 || purchasesAccess(mark.courseId))
  );
  function purchasesAccess(id: string) { return purchases.includes(id); }
  if (isLoading || coursesLoading) return <div className="student-page"><main className="student-narrow">Loading revision…</main></div>;
  if (!user) return null;
  if (!marks.length) return <div className="student-page"><Header isLoggedIn userName={profile?.full_name || ""} />
    <main className="student-narrow"><h1>No saved questions</h1>
      <Link className="student-text-link" to="/saved">Back to saved questions</Link></main>
  </div>;
  return <RevisionSession marks={marks} />;
}

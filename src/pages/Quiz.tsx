import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { StudyFrame } from "@/components/StudyFrame";
import { ReferenceScholar } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useQuizData } from "@/hooks/useQuizData";
import { supabase } from "@/integrations/supabase/client";
import { renderWithMath } from "@/lib/renderWithMath";
import { useToast } from "@/hooks/use-toast";

export default function Quiz() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading: authLoading, purchases } = useAuth();
  const { getCourseById, isLoading: coursesLoading } = useCourses();
  const { questions, isLoading } = useQuizData(id);
  const { toast } = useToast();
  const navigate = useNavigate();
  const owned = !!id && purchases.includes(id);
  const course = id ? getCourseById(id) : undefined;
  const [session, setSession] = useState<typeof questions>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [position, setPosition] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [review, setReview] = useState(false);
  useEffect(() => {
    if (!questions.length) return;
    const list = owned ? [...questions].sort(() => Math.random() - 0.5).slice(0, 25) : questions.slice(0, 10);
    setSession(list); setAnswers({}); setPosition(0); setFinished(false); setReview(false);
  }, [questions, owned]);
  useEffect(() => { if (!authLoading && !user) navigate("/login", { replace: true }); }, [authLoading, user, navigate]);
  const question = session[position];
  const selected = answers[position];
  const score = session.reduce((sum, q, i) => sum + Number(!!q.quiz_options[answers[i]]?.is_correct), 0);
  async function finish() {
    setSaving(true);
    if (owned && user && id) {
      const { error } = await supabase.from("quiz_attempts").insert({
        user_id: user.id, course_id: id, score, total_questions: session.length,
      });
      if (error) toast({ title: "Attempt could not be saved", description: "Your result is shown here. Please try again later.", variant: "destructive" });
    }
    setSaving(false); setFinished(true); window.scrollTo(0, 0);
  }
  function restart() {
    setSession(owned ? [...questions].sort(() => Math.random() - 0.5).slice(0, 25) : questions.slice(0, 10));
    setAnswers({}); setPosition(0); setFinished(false); setReview(false);
  }
  if (authLoading || coursesLoading || isLoading || (questions.length > 0 && !session.length))
    return <StudyFrame><main className="study-single">Loading quiz…</main></StudyFrame>;
  if (!user) return null;
  if (!course || !question) return <StudyFrame><main className="study-single"><h1>Quiz unavailable</h1>
    <Link className="bare" to={"/course/" + id}>Back to course</Link></main></StudyFrame>;
  return <StudyFrame>
    <div className="reading-room quiz-study">
      <header className="reader-head"><div className="reader-bar">
        <Link className="icon-btn" to={"/course/" + id} aria-label="Back to course"><ArrowLeft size={21} /></Link>
        <div className="reader-switch"><strong>{course.code}</strong><small>Confidence check</small></div>
      </div><div className="quiz-progress"><span style={{ width: (finished ? 100 : (position + 1) / session.length * 100) + "%" }} /></div></header>
      {finished ? <main className="reader-body quiz-result-study">
        <p className="book-meta">Quiz complete · {course.code}</p>
        <div className="quiz-result-heading"><h1>{Math.round(score / session.length * 100)}%</h1><ReferenceScholar pose="book" /></div>
        <p className="form-caption">{score} of {session.length} correct</p>
        <div className="course-actions">
          <button className="btn btn-ink" onClick={restart}><RotateCcw size={17} /> Try again</button>
          <button className="btn btn-outline" onClick={() => setReview(!review)}>{review ? "Hide review" : "Review answers"}</button>
          <Link className="btn btn-outline" to={"/course/" + id}>Course <ArrowRight size={17} /></Link>
        </div>
        {review && <div className="quiz-review-list">{session.map((q, i) => <section key={q.id}>
          <p className="book-meta">Question {i + 1}</p><h2>{renderWithMath(q.quiz_question_text)}</h2>
          <p>{q.quiz_options[answers[i]]?.is_correct ? <Check size={16} /> : <X size={16} />} Your answer: {q.quiz_options[answers[i]]?.text}</p>
          <p>Correct answer: {q.quiz_options.find(o => o.is_correct)?.text || "Unavailable"}</p>
          {q.hint && <p className="form-caption">{q.hint}</p>}
        </section>)}</div>}
      </main> : <>
        <main className="reader-body quiz-body">
          <p className="book-meta">Question {position + 1} of {session.length}{!owned && " · Free preview"}</p>
          <h1>{renderWithMath(question.quiz_question_text)}</h1>
          <div className="quiz-options">{question.quiz_options.map((option, i) => <button type="button" key={i}
            aria-pressed={selected === i} onClick={() => setAnswers(prev => ({ ...prev, [position]: i }))}>
            <span>{String.fromCharCode(65 + i)}</span><div>{renderWithMath(option.text)}</div>
          </button>)}</div>
        </main>
        <footer className="reader-foot"><div className="reader-bar">
          <button className="bare" disabled={position === 0} onClick={() => setPosition(position - 1)}><ArrowLeft size={17} /> Back</button>
          <button className="btn btn-ink" disabled={selected === undefined || saving}
            onClick={() => position === session.length - 1 ? void finish() : setPosition(position + 1)}>
            {position === session.length - 1 ? saving ? "Saving…" : "Finish quiz" : "Next question"} <ArrowRight size={17} />
          </button>
        </div></footer>
      </>}
    </div>
  </StudyFrame>;
}

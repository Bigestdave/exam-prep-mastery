import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useCourseQuestions } from "@/hooks/useCourseQuestions";
import { useStudyProgress } from "@/hooks/useStudyProgress";
import { renderWithMath } from "@/lib/renderWithMath";

export function AnswerText({ text }: { text: string }) {
  return <div className="reader-prose">{text.split(/(?=^###\s)/m).map((part, index) => {
    const trimmed = part.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith("### ")) {
      const [heading, ...lines] = trimmed.split("\n");
      return <section key={index}><h2>{heading.slice(4)}</h2><div>{renderWithMath(lines.join("\n").trim())}</div></section>;
    }
    return <section key={index}>{renderWithMath(trimmed)}</section>;
  })}</div>;
}

export default function AnswerView() {
  const { id, questionId } = useParams<{ id: string; questionId: string }>();
  const index = Number(questionId);
  const { user, isLoading, purchases } = useAuth();
  const { getCourseById, isLoading: coursesLoading } = useCourses();
  const { questions, isLoading: questionsLoading, error, refetch } = useCourseQuestions(id);
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  const [showAnswer, setShowAnswer] = useState(false);
  const course = id ? getCourseById(id) : undefined;
  const question = questions.find(q => q.question_index === index);
  const owned = !!id && purchases.includes(id);
  const mark = useMemo(() => id && course && question ? {
    courseId: id, index, code: course.code, prompt: question.question_text
  } : null, [id, index, course, question]);

  useEffect(() => {
    if (!isLoading && !user) navigate("/login", { replace: true });
    else if (!isLoading && user && !questionsLoading && !coursesLoading && index !== 0 && !owned)
      navigate("/course/" + id, { replace: true });
  }, [isLoading, user, questionsLoading, coursesLoading, index, owned, id, navigate]);
  useEffect(() => { setShowAnswer(false); window.scrollTo(0, 0); }, [id, index]);
  useEffect(() => {
    if (mark && user && (index === 0 || owned)) progress.visit(mark);
    // Record a visit when the question changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mark, user?.id, owned]);

  if (isLoading || coursesLoading || questionsLoading) return <div className="student-page"><main className="student-narrow">Loading question…</main></div>;
  if (!user || (index !== 0 && !owned)) return null;
  if (error || !course || !question || !mark) return <div className="student-page"><main className="student-narrow">
    <h1>Question unavailable</h1>
    <p className="student-muted">{error ? "Check your connection and try again." : "This question could not be found."}</p>
    {error && <button className="student-button" onClick={() => void refetch()}>Try again</button>}
    <Link className="student-text-link" to={id ? "/course/" + id : "/dashboard"}><ArrowLeft size={17} /> Back to course</Link>
  </main></div>;
  const position = questions.findIndex(q => q.question_index === index);
  const previous = position > 0 ? questions[position - 1] : undefined;
  const next = position >= 0 ? questions[position + 1] : undefined;
  return (
    <div className="student-page reader-page">
      <header className="reader-header">
        <div className="reader-header-inner">
          <Link className="student-icon-button" aria-label="Back to course" to={"/course/" + id}><ArrowLeft size={21} /></Link>
          <div className="reader-course-title"><strong>{course.code}</strong><span>{course.title}</span></div>
          <button type="button" className={"student-icon-button" + (progress.isSaved(mark) ? " selected" : "")}
            aria-label={progress.isSaved(mark) ? "Remove saved question" : "Save question"}
            aria-pressed={progress.isSaved(mark)} onClick={() => progress.toggle(mark)}>
            <Bookmark size={20} fill={progress.isSaved(mark) ? "currentColor" : "none"} />
          </button>
        </div>
      </header>
      <main className="reader-content">
        <div className="reader-meta"><span>Question {position + 1} of {questions.length}</span>{index === 0 && <span className="reader-free">Free preview</span>}</div>
        <h1>{renderWithMath(question.question_text)}</h1>
        {!showAnswer && <div className="reader-recall"><BookOpen size={24} /><p>Try answering from memory, then reveal the answer.</p></div>}
        {showAnswer && <AnswerText text={question.answer_text || "An answer is not available yet."} />}
      </main>
      <footer className="reader-footer">
        <div className="reader-footer-inner">
          <button type="button" className="student-text-link" onClick={() => setShowAnswer(!showAnswer)}>
            {showAnswer ? <EyeOff size={17} /> : <Eye size={17} />}{showAnswer ? "Hide answer" : "Show answer"}
          </button>
          <div className="reader-pagination">
            {previous && <Link className="student-icon-button" aria-label="Previous question" to={`/course/${id}/answer/${previous.question_index}`}><ArrowLeft size={18} /></Link>}
            {next && owned ? <Link className="student-button" to={`/course/${id}/answer/${next.question_index}`}>Next question <ArrowRight size={17} /></Link>
              : <Link className="student-button" to={"/course/" + id}>Course <ArrowRight size={17} /></Link>}
          </div>
        </div>
      </footer>
    </div>
  );
}

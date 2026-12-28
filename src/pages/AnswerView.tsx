import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, ChevronDown, Eye, EyeOff, Share2 } from "lucide-react";
import { StudyDialog, StudyFrame } from "@/components/StudyFrame";
import { ReferenceBook, ReferenceScholar } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useCourseQuestions } from "@/hooks/useCourseQuestions";
import { useStudyProgress } from "@/hooks/useStudyProgress";
import { renderWithMath } from "@/lib/renderWithMath";

export function AnswerText({ text }: { text: string }) {
  const paragraphs = text.replace(/\r\n/g, "\n").split(/\n\s*(?=#{1,3}\s)|\n\s*\n/);
  return <div className="answer-copy">{paragraphs.filter(Boolean).map((part, index) => {
    const lines = part.trim().split("\n");
    if (/^#{1,3}\s/.test(lines[0])) {
      const heading = lines.shift()!.replace(/^#{1,3}\s*/, "");
      return <section key={index}><h3>{heading}</h3><p>{renderWithMath(lines.join("\n"))}</p></section>;
    }
    return <p key={index}>{renderWithMath(part.trim())}</p>;
  })}</div>;
}

type ReadingSettings = { font: "Serif" | "Sans"; size: number; spacing: "Tight" | "Regular" | "Wide" };
const defaults: ReadingSettings = { font: "Serif", size: 20, spacing: "Regular" };
function readSettings(): ReadingSettings {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem("lcu-reading-settings") || "{}") }; }
  catch { return defaults; }
}

export default function AnswerView() {
  const { id, questionId } = useParams<{ id: string; questionId: string }>();
  const index = Number(questionId);
  const { user, profile, isLoading, purchases } = useAuth();
  const { courses, getCourseById, isLoading: coursesLoading } = useCourses();
  const { questions, isLoading: questionsLoading, error, refetch } = useCourseQuestions(id);
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  const [shown, setShown] = useState(false);
  const [panel, setPanel] = useState<"questions" | "courses" | "settings" | "share" | null>(null);
  const [settings, setSettings] = useState(readSettings);
  const [copied, setCopied] = useState(false);
  const [grid, setGrid] = useState(false);
  const course = id ? getCourseById(id) : undefined;
  const question = questions.find(q => q.course_id === id && q.question_index === index);
  const owned = !!id && purchases.includes(id);
  const mark = useMemo(() => id && course && question ? {
    courseId: id, index, code: course.code, prompt: question.question_text,
  } : null, [id, index, course, question]);
  const semester = courses.filter(c => c.isCurrent && c.faculty === profile?.faculty && c.level === profile?.level);
  const current = questions.filter(q => q.course_id === id).findIndex(q => q.question_index === index);
  const next = current >= 0 ? questions[current + 1] : undefined;
  useEffect(() => {
    if (!isLoading && !user) navigate("/login", { replace: true });
  }, [isLoading, user, navigate]);
  useEffect(() => { setShown(false); setPanel(null); window.scrollTo(0, 0); }, [id, index]);
  useEffect(() => {
    if (mark && user && (index === 0 || owned)) progress.visit(mark);
    // Record a visit when the question changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mark, user?.id, owned]);
  function updateSettings(nextSettings: ReadingSettings) {
    setSettings(nextSettings);
    try { localStorage.setItem("lcu-reading-settings", JSON.stringify(nextSettings)); } catch { /* Keep session preference. */ }
  }
  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.origin + "/course/" + id); setCopied(true); }
    catch { setCopied(false); }
  }
  if (isLoading || coursesLoading || questionsLoading) return <StudyFrame><main className="study-single">Loading question…</main></StudyFrame>;
  if (!user) return null;
  if (index !== 0 && !owned) return <StudyFrame><main className="study-single"><h1>Course access required</h1>
    <Link className="bare" to={"/course/" + id}>Back to course</Link></main></StudyFrame>;
  if (error || !course || !question || !mark) return <StudyFrame><main className="study-single"><h1>Question unavailable</h1>
    {error && <button className="btn btn-ink" onClick={() => void refetch()}>Try again</button>}
    <Link className="bare" to={id ? "/course/" + id : "/dashboard"}><ArrowLeft size={17} /> Back to course</Link></main></StudyFrame>;
  return <StudyFrame>
    <div className="reading-room">
      <header className="reader-head"><div className="reader-bar">
        <Link className="icon-btn" aria-label="Back to courses" to="/dashboard"><ArrowLeft size={22} /></Link>
        <button className="reader-switch" type="button" onClick={() => setPanel("courses")}>
          <strong>{course.code} <ChevronDown size={14} /></strong><small>{course.title}</small>
        </button>
        <div className="reading-actions">
          <button className="icon-btn reader-share" aria-label="Share course" onClick={() => { setCopied(false); setPanel("share"); }}><Share2 size={18} /></button>
          <button className="icon-btn type-tool" aria-label="Reading settings" onClick={() => setPanel("settings")}>Aa</button>
          <button className={"icon-btn bookmark-btn" + (progress.isSaved(mark) ? " marked" : "")}
            aria-label={progress.isSaved(mark) ? "Remove saved question" : "Save question"} aria-pressed={progress.isSaved(mark)}
            onClick={() => progress.toggle(mark)}><Bookmark size={21} fill={progress.isSaved(mark) ? "currentColor" : "none"} /></button>
        </div>
      </div></header>
      <main className="reader-body">
        <div className="reading-meta"><span>Question {current + 1} of {questions.length}{index === 0 ? " · Free" : ""}</span>
          <button className="bare" type="button" aria-expanded={shown} onClick={() => setShown(!shown)}>
            {shown ? <EyeOff size={16} /> : <Eye size={16} />}{shown ? "Hide answer" : "Show answer"}
          </button>
        </div>
        <h1>{renderWithMath(question.question_text)}</h1>
        {shown ? <div className="reading-answer" style={{
          fontFamily: settings.font === "Serif" ? "var(--serif)" : "var(--sans)",
          fontSize: settings.size, lineHeight: { Tight: 1.35, Regular: 1.56, Wide: 1.82 }[settings.spacing],
        }}><AnswerText text={question.answer_text || "An answer is not available yet."} /></div>
          : <div className="recall"><ReferenceScholar pose="think" /><p>Try answering from memory.</p></div>}
      </main>
      <footer className="reader-foot"><div className="reader-bar">
        <button className="bare" onClick={() => setPanel("questions")}><BookOpen size={19} /> Questions</button>
        {!shown ? <button className="btn btn-ink" onClick={() => setShown(true)}>Show answer</button>
          : next && owned ? <Link className="btn btn-ink" to={`/course/${id}/answer/${next.question_index}`}>Next question <ArrowRight size={17} /></Link>
            : <Link className="btn btn-ink" to={"/course/" + id}>Back to course <ArrowRight size={17} /></Link>}
      </div></footer>
    </div>
    <StudyDialog title="Questions" open={panel === "questions"} onClose={() => setPanel(null)}>
      <button className="bare" onClick={() => setGrid(!grid)}>{grid ? "Show list" : "Show grid"}</button>
      <div className={grid ? "question-grid" : "question-list"}>
        {questions.filter(q => q.course_id === id).map(q => q.question_index === 0 || owned
          ? <Link key={q.id} aria-current={q.question_index === index ? "true" : undefined}
            to={`/course/${id}/answer/${q.question_index}`} onClick={() => setPanel(null)}>
            {grid ? q.question_index + 1 : `Question ${q.question_index + 1} · ${q.question_text}`}
          </Link> : <span key={q.id} className="locked">Question {q.question_index + 1}</span>)}
      </div>
    </StudyDialog>
    <StudyDialog title="Switch course" open={panel === "courses"} onClose={() => setPanel(null)}>
      {semester.map((c, i) => <Link key={c.id} className="course-row" to={"/course/" + c.id} onClick={() => setPanel(null)}>
        <ReferenceBook index={i % 3} /><span className="course-copy"><span className="book-meta">{c.code}</span><strong>{c.title}</strong></span><ArrowRight size={17} />
      </Link>)}
    </StudyDialog>
    <StudyDialog title="Reading settings" open={panel === "settings"} onClose={() => setPanel(null)}>
      <div className="study-form">
        <label>Typeface<select value={settings.font} onChange={e => updateSettings({ ...settings, font: e.target.value as ReadingSettings["font"] })}>
          <option>Serif</option><option>Sans</option></select></label>
        <label>Text size <input type="range" min="16" max="28" value={settings.size} onChange={e => updateSettings({ ...settings, size: Number(e.target.value) })} /></label>
        <label>Line spacing<select value={settings.spacing} onChange={e => updateSettings({ ...settings, spacing: e.target.value as ReadingSettings["spacing"] })}>
          <option>Tight</option><option>Regular</option><option>Wide</option></select></label>
      </div>
      <button className="btn btn-ink wide" onClick={() => setPanel(null)}>Done</button>
    </StudyDialog>
    <StudyDialog title="Share course" open={panel === "share"} onClose={() => setPanel(null)}>
      <p className="form-caption">Share a link to {course.code}. Your progress is not included.</p>
      <input className="study-input" readOnly value={window.location.origin + "/course/" + id} onFocus={e => e.target.select()} />
      <button className="btn btn-ink wide" onClick={() => void copyLink()}>{copied ? "Copied" : "Copy link"}</button>
    </StudyDialog>
  </StudyFrame>;
}

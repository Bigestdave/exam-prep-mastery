import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Lock } from "lucide-react";

export function QuestionItem({ courseId, questionIndex, question, isUnlocked, isFreePreview = false, onLockedClick }: {
  courseId: string; questionIndex: number; question: string; isUnlocked: boolean;
  isFreePreview?: boolean; onLockedClick?: () => void;
}) {
  const content = <>
    <span className="question-number">{String(questionIndex + 1).padStart(2, "0")}</span>
    <span className="student-course-copy"><strong>{question}</strong>
      {isFreePreview && <small className="question-free"><BookOpen size={13} /> Free preview</small>}
    </span>
    {isUnlocked || isFreePreview ? <ArrowRight size={18} /> : <Lock size={17} />}
  </>;
  return isUnlocked || isFreePreview
    ? <Link className="student-course question-row" to={"/course/" + courseId + "/answer/" + questionIndex}>{content}</Link>
    : <button className="student-course question-row" type="button" onClick={onLockedClick}>{content}</button>;
}

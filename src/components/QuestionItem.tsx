import { Lock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface QuestionItemProps {
  courseId: string;
  questionIndex: number;
  question: string;
  isUnlocked: boolean;
  isFreePreview?: boolean;
  onLockedClick?: () => void;
}

export function QuestionItem({ 
  courseId, 
  questionIndex, 
  question, 
  isUnlocked, 
  isFreePreview = false,
  onLockedClick 
}: QuestionItemProps) {
  const content = (
    <div className="group flex cursor-pointer items-start gap-4 rounded-2xl border border-border/80 bg-card p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-card-hover sm:p-5">
      <span className={`flex-shrink-0 font-mono text-xs font-medium tracking-wide sm:text-sm ${
        isUnlocked || isFreePreview 
          ? 'text-foreground' 
          : 'text-muted-foreground/40'
      }`}>
        {String(questionIndex + 1).padStart(2, '0')}.
      </span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm leading-relaxed sm:text-[15px] ${
          isUnlocked || isFreePreview ? 'text-foreground' : 'text-muted-foreground'
        }`}>
          {question}
        </p>
        {isFreePreview && (
          <span className="mt-3 inline-flex rounded-full bg-badge-free-bg px-3 py-1 text-[10px] font-semibold tracking-wide text-badge-free-text">
            Free Preview
          </span>
        )}
      </div>
      <div className="flex-shrink-0">
        {isUnlocked || isFreePreview ? (
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
        ) : (
          <Lock className="w-4 h-4 text-muted-foreground/40" />
        )}
      </div>
    </div>
  );

  if (isUnlocked || isFreePreview) {
    return (
      <Link to={`/course/${courseId}/answer/${questionIndex}`}>
        {content}
      </Link>
    );
  }

  return (
    <div onClick={onLockedClick}>
      {content}
    </div>
  );
}

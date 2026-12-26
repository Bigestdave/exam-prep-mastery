import { Lock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface CourseCardProps {
  id: string;
  code: string;
  title: string;
  isOwned?: boolean;
  questionsCount?: number;
}

export function CourseCard({ id, code, title, isOwned = false, questionsCount = 15 }: CourseCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="h-full"
    >
      <Link 
        to={`/course/${id}`}
        className="group flex h-full flex-col rounded-2xl border border-border/80 bg-card p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-card-hover sm:p-5"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-mono font-medium tracking-[0.12em] text-muted-foreground uppercase">
            {code}
          </span>
          {isOwned ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/8 px-2 py-1 text-[10px] font-medium text-accent">
              <CheckCircle className="h-3 w-3" /> Unlocked
            </span>
          ) : (
            <Lock className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
          )}
        </div>
        
        <h3 className="line-clamp-2 flex-1 text-base font-semibold leading-snug text-foreground sm:text-lg">
          {title}
        </h3>
        
        <span className="mt-4 border-t border-border/70 pt-3 text-xs text-muted-foreground">{questionsCount} Questions</span>
      </Link>
    </motion.div>
  );
}

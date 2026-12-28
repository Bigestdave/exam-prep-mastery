import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { usePaystackPayment } from "react-paystack";
import { ArrowLeft, ArrowRight, Check, Grid2X2, List, Lock, Zap } from "lucide-react";
import { StudyDialog, StudyFrame, StudyHeader } from "@/components/StudyFrame";
import { ReferenceBook } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useCourseQuestions } from "@/hooks/useCourseQuestions";
import { useQuizData } from "@/hooks/useQuizData";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { PAYSTACK_PUBLIC_KEY } from "@/lib/paystack";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading, purchases, addPurchase, addPurchases } = useAuth();
  const { courses, getCourseById, isLoading: coursesLoading } = useCourses();
  const { questions, isLoading: questionsLoading, error } = useCourseQuestions(id);
  const { hasQuizData } = useQuizData(id);
  const { toast } = useToast();
  const navigate = useNavigate();
  const [checkout, setCheckout] = useState(false);
  const [extra, setExtra] = useState<string[]>([]);
  const [grid, setGrid] = useState(false);
  const [count, setCount] = useState(0);
  const course = id ? getCourseById(id) : undefined;
  const owned = !!id && purchases.includes(id);
  const others = courses.filter(c => c.isCurrent && c.id !== id && c.faculty === course?.faculty && c.level === course?.level && !purchases.includes(c.id));
  const total = (course?.price || 1000) + extra.reduce((sum, key) => sum + (courses.find(c => c.id === key)?.price || 1000), 0);
  const selectedIds = id ? [id, ...extra] : [];

  useEffect(() => { if (!isLoading && !user) navigate("/login", { replace: true }); }, [isLoading, user, navigate]);
  useEffect(() => {
    let active = true;
    setCount(0);
    if (!id || owned) return;
    void supabase.from("course_questions").select("*", { count: "exact", head: true }).eq("course_id", id)
      .then(({ count: result }) => { if (active && result !== null) setCount(result); });
    return () => { active = false; };
  }, [id, owned]);

  const initializePayment = usePaystackPayment({
    reference: `${course?.id}_${Date.now()}`,
    email: user?.email || "",
    amount: total * 100,
    publicKey: PAYSTACK_PUBLIC_KEY,
    metadata: {
      course_id: course?.id || "", course_code: course?.code || "",
      payment_type: extra.length ? "bundle" : "single",
      bundle_course_ids: extra.length ? selectedIds : undefined,
      custom_fields: [{ display_name: "Course", variable_name: "course", value: extra.length ? selectedIds.length + " courses" : course?.title || "" }],
    },
  });
  function pay() {
    setCheckout(false);
    initializePayment({
      onSuccess: async () => {
        if (!course) return;
        if (extra.length) await addPurchases(selectedIds);
        else await addPurchase(course.id);
        toast({ title: "Payment completed", description: "Your course access is being updated." });
        setExtra([]);
      },
      onClose: () => toast({ title: "Payment cancelled", description: "You can try again when you are ready." }),
    });
  }
  function openCheckout() { setExtra([]); setCheckout(true); }
  if (isLoading || coursesLoading) return <StudyFrame><main className="study-single">Loading course…</main></StudyFrame>;
  if (!user) return null;
  if (!course) return <StudyFrame><StudyHeader /><main className="study-single"><h1>Course unavailable</h1><Link className="bare" to="/dashboard">Back to courses</Link></main></StudyFrame>;
  const questionCount = owned ? questions.length : Math.max(count, questions.length);
  const available = new Map(questions.filter(q => q.course_id === id).map(q => [q.question_index, q]));
  return <StudyFrame>
    <StudyHeader />
    <main className="study-single course-study">
      <Link className="bare study-back" to="/dashboard"><ArrowLeft size={17} /> Your courses</Link>
      <section className="course-study-intro">
        <ReferenceBook index={Math.max(0, courses.findIndex(c => c.id === id)) % 3} />
        <div><p className="book-meta">{course.code} · {owned ? "Unlocked" : "Free preview"}</p>
          <h1>{course.title}</h1><p className="form-caption">{course.faculty} · {course.level} · {questionCount} questions</p></div>
      </section>
      <div className="course-actions">
        {available.has(0) && <Link className="btn btn-ink" to={`/course/${id}/answer/0`}>Read first answer <ArrowRight size={17} /></Link>}
        {hasQuizData && <Link className="btn btn-outline" to={`/course/${id}/quiz`}><Zap size={16} /> {owned ? "Take quiz" : "Try free quiz"}</Link>}
        {!owned && <button className="btn btn-blue" type="button" onClick={openCheckout}><Lock size={16} /> Unlock · ₦{course.price.toLocaleString()}</button>}
      </div>
      <div className="question-list-head"><h2>Questions</h2>
        <div><button className="icon-btn" aria-label={grid ? "Show list" : "Show grid"} type="button" onClick={() => setGrid(!grid)}>
          {grid ? <List size={19} /> : <Grid2X2 size={19} />}
        </button></div>
      </div>
      {questionsLoading ? <p className="form-caption">Loading questions…</p> : error ? <p className="form-caption">Questions could not be loaded. Please try again.</p> :
        questionCount ? <div className={grid ? "question-grid" : "question-list"}>
          {Array.from({ length: questionCount }, (_, index) => {
            const question = available.get(index);
            const locked = !owned && index !== 0;
            const content = grid ? <>{index + 1}{locked && <Lock size={12} />}</> : <>
              <span className="item-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="question-name">{locked ? "Question " + (index + 1) : question?.question_text || "Question " + (index + 1)}
                {index === 0 && <small>Free answer</small>}</span>{locked && <Lock size={15} />}</>;
            return locked ? <button key={index} type="button" className="locked" onClick={openCheckout} aria-label={`Question ${index + 1}, locked`}>{content}</button>
              : <Link key={index} to={`/course/${id}/answer/${index}`}>{content}</Link>;
          })}
        </div> : <p className="form-caption">Questions are being prepared for this course.</p>}
    </main>
    <StudyDialog title={`Unlock ${course.code}`} open={checkout} onClose={() => setCheckout(false)}>
      <p className="form-caption">Get access to all answers in this course. You can add other courses for a single payment.</p>
      <div className="checkout-selection">
        <div className="checkout-row"><Check size={17} /><span>{course.code} · {course.title}</span><strong>₦{(course.price || 1000).toLocaleString()}</strong></div>
        {others.map(c => <label className="checkout-row" key={c.id}>
          <input type="checkbox" checked={extra.includes(c.id)} onChange={() => setExtra(prev => prev.includes(c.id) ? prev.filter(x => x !== c.id) : [...prev, c.id])} />
          <span>{c.code} · {c.title}</span><strong>₦{(c.price || 1000).toLocaleString()}</strong>
        </label>)}
      </div>
      <button className="btn btn-ink wide" type="button" onClick={pay}>Pay ₦{total.toLocaleString()} with Paystack <ArrowRight size={17} /></button>
    </StudyDialog>
  </StudyFrame>;
}

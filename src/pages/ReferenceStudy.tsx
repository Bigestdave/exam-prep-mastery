import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePaystackPayment } from "react-paystack";
import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/hooks/useAdmin";
import { useCourses } from "@/hooks/useCourses";
import { useStudyProgress, type StudyMark } from "@/hooks/useStudyProgress";
import { useToast } from "@/hooks/use-toast";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LoaderGooeyBlobs } from "@/components/ui/loaders-gooey-blobs";
import { supabase } from "@/integrations/supabase/client";
import { allDepartments } from "@/data/departments";
import { levels } from "@/data/courses";
import { PAYSTACK_PUBLIC_KEY } from "@/lib/paystack";
import { confirmPayment, type PaymentResult, type PendingPayment } from "@/lib/payment-status";
import { decodeStudyIndex, parseQuestionParts, studyIndex } from "@/lib/question-parts";
import { mountReferenceStudy } from "@/vendor/reference-landing.js";

type Row = { course_id: string; question_index: number; question_text: string; answer_text: string };
type Settings = { theme: string; font: string; size: number; spacing: string };

const paymentKey = (userId: string) => "lcu-pending-payment:" + userId;
function readPendingPayment(userId: string): PendingPayment | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(paymentKey(userId)) || "null");
    return value && typeof value.reference === "string" && Array.isArray(value.courseIds) &&
      value.courseIds.length && value.courseIds.every((id: unknown) => typeof id === "string") ? value : null;
  } catch { return null; }
}
function savePendingPayment(userId: string, payment: PendingPayment | null) {
  try {
    if (payment) sessionStorage.setItem(paymentKey(userId), JSON.stringify(payment));
    else sessionStorage.removeItem(paymentKey(userId));
  } catch { /* Payment verification can continue without browser storage. */ }
}
const defaults: Settings = { theme: "Light", font: "Serif", size: 19, spacing: "Regular" };
const settingsKey = "lcu-reference-settings";
function readSettings(): Settings {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(settingsKey) || "{}") }; }
  catch { return defaults; }
}
function readHistory(key: string): string[] {
  try { const value: unknown = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value.filter(x => typeof x === "string") : []; }
  catch { return []; }
}

function StudySurface({ props }: { props: object }) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<ReturnType<typeof mountReferenceStudy> | null>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    if (!host.current) return;
    const mounted = mountReferenceStudy(host.current, props);
    instance.current = mounted;
    return () => { mounted.unmount(); instance.current = null; };
    // The reference renderer is mounted once and updated separately.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { instance.current?.update(props); }, [props]);
  return <motion.div
    className="study-screen-enter"
    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
    transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
  ><div className="lcu-reference"><div ref={host} /></div></motion.div>;
}

function SemesterLoadingScreen({ dark }: { dark: boolean }) {
  const reduceMotion = useReducedMotion();
  return <motion.main
    className="lcu-reference semester-loading-screen"
    role="status"
    aria-live="polite"
    aria-busy="true"
    initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.015 }}
    transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
  >
    <div className="lcu semester-loading-canvas" data-theme={dark ? "dark" : "light"}>
    <div className="semester-loading-content">
      <motion.div
        className="semester-loading-mascot-wrap"
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : 0.06, ease: [0.22, 1, 0.36, 1] }}
      >
        <img className="semester-loading-image" src="/mascot-study-loader.webp" alt="LCU Prep scholar reading a book" />
      </motion.div>
      <motion.p
        className="semester-loading-label"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.32, delay: reduceMotion ? 0 : 0.12 }}
      >Getting your study space ready</motion.p>
      <LoaderGooeyBlobs
        className="semester-loading-dots"
        size={13}
        color="var(--ink)"
        duration={1.45}
        aria-hidden="true"
      />
      <p className="semester-loading-caption">Preparing your courses and saved progress</p>
    </div>
    </div>
  </motion.main>;
}

export default function ReferenceStudy() {
  const { user, profile, isLoading, purchases, addPurchases, logout } = useAuth();
  const { isAdmin } = useAdmin();
  const { allCourses: courses, isLoading: coursesLoading } = useCourses();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const initialPayment = useMemo(() => user?.id ? readPendingPayment(user.id) : null, [user?.id]);
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const requestedCourse = params.get("course");
  const where = params.get("read") ? "read/" + params.get("read") : params.get("view") === "revision" ? "revision" : params.get("view") === "archive" ? "archive" : "study";
  const [rows, setRows] = useState<Row[]>([]);
  const [loadedKey, setLoadedKey] = useState("");
  const [failure, setFailure] = useState("");
  const [retry, setRetry] = useState(0);
  const [settings, setSettings] = useState(readSettings);
  const [reviseAt, setReviseAt] = useState<string | undefined>();
  const historyKey = "lcu-reference-read:" + (user?.id || "guest");
  const [history, setHistory] = useState<string[]>(() => readHistory(historyKey));
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => { setHistory(readHistory(historyKey)); }, [historyKey]);
  useEffect(() => {
    if (!isLoading && !user) navigate("/login?redirect=" + encodeURIComponent("/dashboard" + location.search), { replace: true });
    else if (!isLoading && profile && (!profile.faculty || !profile.level)) navigate("/onboarding", { replace: true });
  }, [isLoading, user, profile, navigate, location.search]);

  const readCourse = params.get("read")?.split("/")[0];
  const relevant = useMemo(() => courses.filter(c =>
    (c.isCurrent && c.faculty === profile?.faculty && c.level === profile?.level) ||
    purchases.includes(c.id) || progress.saved.some(m => m.courseId === c.id) ||
    progress.last?.courseId === c.id || c.id === requestedCourse || c.id === readCourse || initialPayment?.courseIds.includes(c.id)
  ), [courses, profile?.faculty, profile?.level, purchases, progress.saved, progress.last, requestedCourse, readCourse, initialPayment]);
  const ids = relevant.map(c => c.id).sort().join(",");
  const loadKey = (user?.id || "") + ":" + ids + ":" + purchases.slice().sort().join(",");
  useEffect(() => {
    if (!user || !ids) return;
    let active = true;
    setFailure("");
    const load = async () => {
      const result: Row[] = [];
      try {
        for (let start = 0; ; start += 1000) {
          const { data, error } = await supabase.from("course_questions")
            .select("course_id,question_index,question_text,answer_text")
            .in("course_id", ids.split(",")).eq("status", "published")
            .order("course_id").order("question_index").range(start, start + 999);
          if (error) throw error;
          result.push(...(data || []));
          if (!data || data.length < 1000) break;
        }
        if (active) { setRows(result); setLoadedKey(loadKey); }
      } catch {
        if (active) { setFailure("Couldn’t load course questions. Check your connection and try again."); setLoadedKey(loadKey); }
      }
    };
    void load();
    return () => { active = false; };
  }, [user, ids, loadKey, retry]);

  const catalogue = useMemo(() => relevant.map((c, spine) => ({
    slug: c.id, code: c.code, title: c.title, dept: c.faculty, level: c.level, isCurrent: c.isCurrent,
    price: c.price, spine,
    questions: rows.filter(r => r.course_id === c.id).sort((a, b) => a.question_index - b.question_index)
      .map(r => ({ index: r.question_index, ...parseQuestionParts(r.question_text, r.answer_text || "") })),
  })).filter(c => c.questions.length > 0), [relevant, rows]);
  type Course = typeof catalogue[number];
  const refFor = useCallback((mark?: StudyMark) => {
    if (!mark) return undefined;
    const course = catalogue.find(c => c.slug === mark.courseId);
    const decoded = decodeStudyIndex(mark.index);
    const position = course?.questions.findIndex(q => q.index === decoded.index) ?? -1;
    if (position < 0) return undefined;
    const question = course!.questions[position];
    if (decoded.part && !question.parts?.[decoded.part]) return undefined;
    const sharedAnswer = question.parts?.some(part => part.answerShared);
    return mark.courseId + "/" + (position + 1) + (sharedAnswer ? "" : question.parts?.[decoded.part]?.label || "");
  }, [catalogue]);
  const markFor = useCallback((ref: string): StudyMark | undefined => {
    const [id, label] = ref.split("/");
    const match = /^(\d+)([a-z]*)$/i.exec(label || "");
    if (!match) return undefined;
    const course = catalogue.find(c => c.slug === id);
    const question = course?.questions[Number(match[1]) - 1];
    if (!course || !question) return undefined;
    const part = match[2] ? question.parts?.findIndex(p => p.label === match[2].toLowerCase()) : 0;
    if (part === undefined || part < 0) return undefined;
    return { courseId: id, index: studyIndex(question.index, part), code: course.code,
      prompt: question.parts?.[part]?.prompt || question.prompt };
  }, [catalogue]);
  const record = useCallback((ref: string) => {
    const mark = markFor(ref);
    if (!mark) return;
    progress.visit(mark);
    setHistory(current => {
      const next = [...current.filter(item => item !== ref), ref];
      try { localStorage.setItem(historyKey, JSON.stringify(next)); } catch { /* Keep session history. */ }
      return next;
    });
  }, [markFor, progress, historyKey]);
  const lastRecorded = useRef("");
  useEffect(() => {
    const ref = params.get("read");
    if (!ref) { lastRecorded.current = ""; return; }
    const mark = markFor(ref);
    if (!mark || (mark.index !== 0 && !purchases.includes(mark.courseId)) || lastRecorded.current === ref) return;
    lastRecorded.current = ref;
    record(ref);
  }, [params, markFor, purchases, record]);
  const go = useCallback((destination: string, replace = false) => {
    if (destination === "home") { navigate("/"); return; }
    if (destination.startsWith("read/")) {
      const ref = destination.slice(5);
      navigate("/dashboard?read=" + encodeURIComponent(ref), { replace });
    } else navigate(destination === "revision" ? "/dashboard?view=revision" : destination === "archive" ? "/dashboard?view=archive" : "/dashboard", { replace });
  }, [navigate]);
  const update = useCallback((patch: { saved?: string[]; settings?: Settings; name?: string; dept?: string; level?: string; reviseAt?: string }) => {
    if (patch.saved) {
      const previous = [...new Set(progress.saved
        .filter(mark => courses.some(c => c.id === mark.courseId && c.isCurrent))
        .map(refFor).filter((x): x is string => !!x))];
      const next = new Set(patch.saved);
      const changed = [...new Set([...previous, ...patch.saved])]
        .filter(ref => previous.includes(ref) !== next.has(ref));
      changed.forEach(ref => {
        const mark = markFor(ref);
        if (!mark) return;
        const decoded = decodeStudyIndex(mark.index);
        const question = catalogue.find(course => course.slug === mark.courseId)?.questions
          .find(item => item.index === decoded.index);
        if (question?.parts?.some(part => part.answerShared)) {
          const savedParts = progress.saved.filter(item => item.courseId === mark.courseId &&
            decodeStudyIndex(item.index).index === decoded.index);
          if (next.has(ref)) {
            if (!savedParts.length) progress.toggle(mark);
          } else savedParts.forEach(item => progress.toggle(item));
        } else progress.toggle(mark);
      });
      setReviseAt(undefined);
    }
    if (patch.settings) {
      setSettings(patch.settings);
      try { localStorage.setItem(settingsKey, JSON.stringify(patch.settings)); } catch { /* Keep session preference. */ }
    }
    if ("reviseAt" in patch) setReviseAt(patch.reviseAt);
    if (user && (patch.name || patch.dept || patch.level)) {
      const rest = (profile?.full_name || "").trim().split(/\s+/).slice(1).join(" ");
      const values = {
        full_name: patch.name ? [patch.name, rest].filter(Boolean).join(" ") : profile?.full_name,
        faculty: patch.dept || profile?.faculty, level: patch.level || profile?.level,
      };
      void supabase.from("profiles").update(values).eq("id", user.id).then(({ error }) => {
        if (error) toast({ title: "Couldn’t update study details", description: error.message, variant: "destructive" });
        else window.location.assign("/dashboard");
      });
    }
  }, [progress, refFor, markFor, catalogue, courses, user, profile, toast]);
  const initializePayment = usePaystackPayment({ publicKey: PAYSTACK_PUBLIC_KEY });
  const verifyCheckout = useCallback(async (payment: PendingPayment): Promise<PaymentResult> => {
    if (!user || !payment.reference || !payment.courseIds.length) return "pending";
    const result = await confirmPayment(payment, {
      verify: reference => supabase.functions.invoke("verify-payment", { body: { reference } }),
      purchases: ids => supabase.from("purchases").select("course_id").eq("user_id", user.id).in("course_id", ids),
    });
    if (result === "success") {
      await addPurchases(payment.courseIds);
      savePendingPayment(user.id, null);
    }
    return result;
  }, [user, addPurchases]);

  const resumePayment = useCallback((): Promise<PaymentResult> => {
    const payment = user ? readPendingPayment(user.id) : null;
    return payment ? verifyCheckout(payment) : Promise.resolve("pending");
  }, [user, verifyCheckout]);

  const checkout = useCallback((courseIds: string[], onProcessing: () => void): Promise<PaymentResult> => {
    if (!user?.email || !courseIds.length) return Promise.resolve("failed");
    const selected: Course[] = courseIds.flatMap(id => {
      const course = catalogue.find(c => c.slug === id);
      return course ? [course] : [];
    });
    if (selected.length !== courseIds.length) return Promise.resolve("failed");
    const reference = "LCU_" + crypto.randomUUID();
    savePendingPayment(user.id, { reference, courseIds });
    return new Promise<PaymentResult>(resolve => {
      let reported = false;
      initializePayment({
        config: {
          email: user.email, amount: selected.reduce((sum, c) => sum + c.price, 0) * 100,
          reference,
          metadata: { course_id: selected[0].slug, course_code: selected[0].code,
            payment_type: selected.length > 1 ? "bundle" : "single",
            bundle_course_ids: selected.length > 1 ? courseIds : undefined,
            custom_fields: [{ display_name: "Course", variable_name: "course", value: selected.map(c => c.code).join(", ") }] },
        },
        onClose: () => {
          if (!reported) {
            savePendingPayment(user.id, null);
            resolve("cancelled");
          }
        },
        onSuccess: async (response: { reference?: string }) => {
          if (reported) return;
          reported = true;
          const payment = { reference: response.reference || reference, courseIds };
          savePendingPayment(user.id, payment);
          onProcessing();
          try { resolve(await verifyCheckout(payment)); }
          catch { resolve("pending"); }
        },
      });
    }).catch(() => {
      savePendingPayment(user.id, null);
      return "failed";
    });
  }, [user, catalogue, initializePayment, verifyCheckout]);
  const saved = progress.saved.filter(mark => courses.some(c => c.id === mark.courseId && c.isCurrent))
    .map(refFor).filter((x): x is string => !!x);
  const archived = progress.saved.filter(mark => courses.some(c => c.id === mark.courseId && !c.isCurrent));
  const archivedRefs = archived.flatMap(mark => {
    const ref = refFor(mark);
    return ref ? [{ ...mark, ref, canOpen: mark.index === 0 || purchases.includes(mark.courseId) }] : [];
  });
  const last = refFor(progress.last);
  const currentRef = params.get("read");
  const currentMark = currentRef ? markFor(currentRef) : undefined;
  const validRead = currentRef && currentMark && (currentMark.index === 0 || purchases.includes(currentMark.courseId));
  const visible = catalogue.filter(c => c.isCurrent && c.dept === profile?.faculty && c.level === profile?.level);
  const userData = {
    name: profile?.full_name?.trim().split(/\s+/)[0] || user?.email?.split("@")[0] || "Student",
    email: user?.email || "", dept: profile?.faculty || "", level: profile?.level || "",
    unlocked: purchases, saved: [...new Set(saved)], last: last && visible.some(c => last.startsWith(c.slug + "/")) ? last : undefined,
    read: [...new Set([...history, ...(last ? [last] : [])])].filter(ref => visible.some(c => ref.startsWith(c.slug + "/"))), settings, reviseAt,
  };
  const props = {
    user: userData, catalogue, where: validRead ? where : where === "revision" ? where : "study",
    navigate: go, update, checkout, resumePayment,
    initialPayment: initialPayment && initialPayment.courseIds.every(id => catalogue.some(c => c.slug === id)) ? initialPayment : null,
    dark: settings.theme === "Dark" || (settings.theme === "System" && systemDark),
    signOut: () => { void logout().then(() => navigate("/")); },
    isAdmin, goAdmin: () => navigate("/admin"), departments: allDepartments, levels, hasArchived: archived.length > 0,
    syncStatus: progress.syncStatus, offline: false,
    initialCourse: requestedCourse && catalogue.some(c => c.slug === requestedCourse) ? requestedCourse : undefined,
    initialPanel: params.get("panel") || undefined,
    shareLink: (course: Course) => window.location.origin + "/dashboard?read=" + encodeURIComponent(course.slug + "/1"),
  };
  const preparing = isLoading || coursesLoading || !user || !profile || (ids && loadedKey !== loadKey && !rows.length);
  if (!preparing && !failure && where === "archive") return <div className="lcu-reference">
    <div className="lcu" data-theme={props.dark ? "dark" : "light"}>
      <main className="study-single semester-archive">
        <button className="study-back" onClick={() => go("study")}>← Current semester</button>
        <h1>Past saved questions</h1>
        <p className="form-caption">Questions saved in previous semesters are kept here.</p>
        {archivedRefs.length ? <div className="archive-list">{archivedRefs.map(mark =>
          <div className="archive-item" key={mark.ref}>
            <div><p className="form-caption">{mark.code}</p><p>{mark.prompt}</p></div>
            {mark.canOpen ? <button className="bare" onClick={() => go("read/" + mark.ref)}>Open →</button> :
              <span className="form-caption">Access unavailable</span>}
          </div>
        )}</div> : <p className="form-caption">No past saved questions yet.</p>}
      </main>
    </div>
  </div>;
  return <AnimatePresence mode="wait">
    {preparing ? <SemesterLoadingScreen key="semester-loading" dark={props.dark} /> : failure ? (
      <motion.div
        key="study-error"
        className="study-screen-enter lcu-reference"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      ><div className="lcu" data-theme={props.dark ? "dark" : "light"}><main className="study-single">
        <h1>Course data unavailable</h1><p className="form-caption">{failure}</p>
        <button className="btn btn-ink" onClick={() => setRetry(retry + 1)}>Try again</button>
      </main></div></motion.div>
    ) : user ? <StudySurface key={user.id} props={props} /> : null}
  </AnimatePresence>;
}

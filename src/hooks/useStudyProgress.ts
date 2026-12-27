import { useCallback, useSyncExternalStore } from "react";
import { supabase } from "@/integrations/supabase/client";
import { decodeStudyIndex, parseQuestionParts } from "@/lib/question-parts";

export type StudyMark = {
  courseId: string;
  index: number;
  code: string;
  prompt: string;
};

type Ref = Pick<StudyMark, "courseId" | "index">;
type StudyState = { saved: StudyMark[]; last?: StudyMark };
type Operation = { kind: "save" | "remove" | "visit"; mark: StudyMark };
type SyncStatus = "loading" | "syncing" | "synced" | "offline";
type Snapshot = StudyState & { syncStatus: SyncStatus };
type Store = {
  userId?: string;
  key: string;
  snapshot: Snapshot;
  pending: Operation[];
  listeners: Set<() => void>;
  loaded: boolean;
  running: boolean;
};

const stores = new Map<string, Store>();
const empty = (): StudyState => ({ saved: [] });
const same = (a: Ref, b: Ref) => a.courseId === b.courseId && a.index === b.index;
const refKey = (ref: Ref) => ref.courseId + ":" + ref.index;

function read(key: string): { state: StudyState; pending: Operation[] } {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    if (value && Array.isArray(value.saved)) {
      return { state: { saved: value.saved, last: value.last }, pending: Array.isArray(value.pending) ? value.pending : [] };
    }
  } catch {
    // A missing or unreadable cache starts with an empty study state.
  }
  return { state: empty(), pending: [] };
}

function getStore(userId?: string): Store {
  const key = "lcu-study-progress:" + (userId || "guest");
  let store = stores.get(key);
  if (!store) {
    const cached = userId ? read(key) : { state: empty(), pending: [] };
    store = { userId, key, snapshot: { ...cached.state, syncStatus: userId ? "loading" : "synced" },
      pending: cached.pending, listeners: new Set(), loaded: false, running: false };
    stores.set(key, store);
  }
  return store;
}

function publish(store: Store, state: StudyState, syncStatus: SyncStatus) {
  store.snapshot = { saved: state.saved, last: state.last, syncStatus };
  if (store.userId) {
    try { localStorage.setItem(store.key, JSON.stringify({ ...state, pending: store.pending })); } catch {
      // Cloud sync can continue when browser storage is unavailable.
    }
  }
  store.listeners.forEach(listener => listener());
}

function apply(state: StudyState, op: Operation): StudyState {
  if (op.kind === "visit") return { ...state, last: op.mark };
  const rest = state.saved.filter(mark => !same(mark, op.mark));
  return { ...state, saved: op.kind === "save" ? [op.mark, ...rest] : rest };
}

function isRef(value: unknown): value is Ref {
  if (!value || typeof value !== "object") return false;
  const ref = value as Partial<Ref>;
  return typeof ref.courseId === "string" && Number.isInteger(ref.index) && ref.index! >= 0;
}

async function hydrate(raw: unknown, cached: StudyState): Promise<StudyState> {
  const data = raw as { saved?: unknown; last?: unknown } | null;
  const saved = Array.isArray(data?.saved) ? data.saved.filter(isRef) : [];
  const last = isRef(data?.last) ? data.last : undefined;
  const refs = [...saved, ...(last ? [last] : [])];
  if (!refs.length) return empty();

  const cache = new Map([...cached.saved, ...(cached.last ? [cached.last] : [])].map(mark => [refKey(mark), mark]));
  const ids = [...new Set(refs.map(ref => ref.courseId))];
  const { data: courses } = await supabase.from("courses").select("id,code").in("id", ids);
  const codes = new Map((courses || []).map(course => [course.id, course.code]));
  const questions = new Map<string, string>();
  await Promise.all(ids.map(async id => {
    const indexes = [...new Set(refs.filter(ref => ref.courseId === id).map(ref => decodeStudyIndex(ref.index).index))];
    const { data: rows } = await supabase.from("course_questions")
      .select("course_id,question_index,question_text").eq("course_id", id).in("question_index", indexes);
    rows?.forEach(row => questions.set(refKey({ courseId: row.course_id, index: row.question_index }), row.question_text));
  }));
  const mark = (ref: Ref): StudyMark => {
    const decoded = decodeStudyIndex(ref.index);
    const text = questions.get(refKey({ courseId: ref.courseId, index: decoded.index }));
    const parsed = text ? parseQuestionParts(text) : undefined;
    return {
      ...ref,
      code: codes.get(ref.courseId) || cache.get(refKey(ref))?.code || "Course",
      prompt: parsed?.parts?.[decoded.part]?.prompt || parsed?.prompt ||
        cache.get(refKey(ref))?.prompt || "Question " + (decoded.index + 1),
    };
  };
  return { saved: saved.map(mark), last: last ? mark(last) : undefined };
}

function sync(store: Store) {
  if (!store.userId || store.running) return;
  store.running = true;
  void (async () => {
    try {
      if (!store.loaded) {
        const before = store.snapshot;
        const { data, error } = await supabase.from("profiles").select("study_progress")
          .eq("id", store.userId!).maybeSingle();
        if (error || !data) throw error || new Error("Profile unavailable");
        if (data.study_progress === null) {
          // Import bookmarks already saved on this device before cloud sync existed.
          const imports: Operation[] = before.saved.map(mark => ({ kind: "save", mark }));
          if (before.last) imports.push({ kind: "visit", mark: before.last });
          store.pending = [...imports, ...store.pending];
        } else {
          const remote = await hydrate(data.study_progress, before);
          const next = store.pending.reduce(apply, remote);
          publish(store, next, store.pending.length ? "syncing" : "synced");
        }
        store.loaded = true;
      }
      while (store.pending.length) {
        const op = store.pending[0];
        publish(store, store.snapshot, "syncing");
        const { error } = await supabase.rpc("update_study_progress", {
          p_user_id: store.userId!, p_operation: op.kind,
          p_course_id: op.mark.courseId, p_question_index: op.mark.index,
        });
        if (error) throw error;
        store.pending.shift();
      }
      publish(store, store.snapshot, "synced");
    } catch {
      publish(store, store.snapshot, "offline");
    } finally {
      store.running = false;
    }
  })();
}

function subscribe(store: Store, listener: () => void) {
  store.listeners.add(listener);
  const refresh = () => {
    if (!store.running && !store.pending.length) store.loaded = false;
    sync(store);
  };
  if (store.listeners.size === 1 && store.userId) {
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    // Keep the same refresh handler until the final subscriber leaves.
    refreshHandlers.set(store, refresh);
    sync(store);
  }
  return () => {
    store.listeners.delete(listener);
    if (!store.listeners.size) {
      const handler = refreshHandlers.get(store);
      if (handler) {
        window.removeEventListener("online", handler);
        window.removeEventListener("focus", handler);
        refreshHandlers.delete(store);
      }
    }
  };
}
const refreshHandlers = new WeakMap<Store, () => void>();

export function useStudyProgress(userId?: string) {
  const store = getStore(userId);
  const subscribeToStore = useCallback((listener: () => void) => subscribe(store, listener), [store]);
  const getSnapshot = useCallback(() => store.snapshot, [store]);
  const state = useSyncExternalStore(subscribeToStore, getSnapshot, getSnapshot);

  const change = useCallback((op: Operation) => {
    if (!store.userId) return;
    store.pending.push(op);
    publish(store, apply(store.snapshot, op), "syncing");
    sync(store);
  }, [store]);

  return {
    ...state,
    isSaved: (mark: StudyMark) => state.saved.some(item => same(item, mark)),
    toggle: (mark: StudyMark) => change({
      kind: store.snapshot.saved.some(item => same(item, mark)) ? "remove" : "save", mark,
    }),
    visit: (mark: StudyMark) => change({ kind: "visit", mark }),
  };
}

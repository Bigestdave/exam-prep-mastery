import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

export interface Course {
  id: string;
  code: string;
  title: string;
  faculty: string;
  level: string;
  price: number;
  semester_id: string;
  isCurrent: boolean;
}

type Snapshot = { rows: Course[]; isLoading: boolean; fetchedAt: number };
type Store = { snapshot: Snapshot; listeners: Set<() => void>; pending?: Promise<void> };
const stores = new Map<string, Store>();
const FRESH_FOR = 60_000;

function getStore(key: string): Store {
  let store = stores.get(key);
  if (!store) {
    store = { snapshot: { rows: [], isLoading: true, fetchedAt: 0 }, listeners: new Set() };
    stores.set(key, store);
  }
  return store;
}

function load(store: Store, force = false): Promise<void> {
  if (store.pending) return store.pending;
  if (!force && store.snapshot.fetchedAt && Date.now() - store.snapshot.fetchedAt < FRESH_FOR) return Promise.resolve();
  store.pending = (async () => {
    const [{ data: terms, error: termError }, { data, error }] = await Promise.all([
      supabase.from("semester_config").select("id").eq("is_active", true),
      supabase.from("courses").select("id, code, title, faculty, level, price, semester_id")
        .order("created_at", { ascending: true }),
    ]);
    if (termError || error) {
      if (!store.snapshot.fetchedAt) toast({ title: "Couldn't load courses", description: "Check your connection and try again.", variant: "destructive" });
      store.snapshot = { ...store.snapshot, isLoading: false };
    } else {
      const current = terms?.[0]?.id;
      store.snapshot = {
        rows: (data || []).map(row => ({ ...row, isCurrent: row.semester_id === current })),
        isLoading: false, fetchedAt: Date.now(),
      };
    }
    store.listeners.forEach(listener => listener());
  })().finally(() => { store.pending = undefined; });
  return store.pending;
}

export function useCourses() {
  const { user, purchases } = useAuth();
  const store = getStore(user?.id || "guest");
  const subscribe = useCallback((listener: () => void) => {
    store.listeners.add(listener);
    return () => { store.listeners.delete(listener); };
  }, [store]);
  const getSnapshot = useCallback(() => store.snapshot, [store]);
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  useEffect(() => {
    void load(store);
    const refresh = () => { void load(store); };
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [store]);

  // Keep previously purchased courses available for reading and revision.
  const courses = useMemo(() => snapshot.rows.filter(row => row.isCurrent || purchases.includes(row.id)), [snapshot.rows, purchases]);
  const getCourseById = (id: string) => courses.find(course => course.id === id);
  const getCoursesByFacultyAndLevel = (faculty: string, level: string) =>
    courses.filter(course => course.isCurrent && course.faculty === faculty && course.level === level);

  return { courses, allCourses: snapshot.rows, isLoading: snapshot.isLoading, fetchCourses: () => load(store, true), getCourseById, getCoursesByFacultyAndLevel };
}

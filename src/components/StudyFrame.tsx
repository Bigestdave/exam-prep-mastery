import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bookmark, ChevronDown, LogOut, Moon, Sun, X, Zap } from "lucide-react";
import { ReferenceBrand } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/hooks/useAdmin";
import { useRole } from "@/hooks/useRole";
import { supabase } from "@/integrations/supabase/client";
import { facultyCategories } from "@/data/departments";
import { levels } from "@/data/courses";
import { useToast } from "@/hooks/use-toast";

const listeners = new Set<() => void>();
let dark = false;
try { dark = localStorage.getItem("lcu-study-theme") === "dark"; } catch { /* Storage may be unavailable. */ }
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
const getTheme = () => dark;
function toggleTheme() {
  dark = !dark;
  try { localStorage.setItem("lcu-study-theme", dark ? "dark" : "light"); } catch { /* Keep the current session preference. */ }
  listeners.forEach(listener => listener());
}

export function StudyFrame({ children }: { children: ReactNode }) {
  const isDark = useSyncExternalStore(subscribe, getTheme, () => false);
  return <div className="lcu-reference"><div className="lcu" data-theme={isDark ? "dark" : "light"}>
    <div className="study-app">{children}</div>
  </div></div>;
}

export function StudyHeader() {
  const { user, profile, logout } = useAuth();
  const { isAdmin } = useAdmin();
  const { isModifier } = useRole();
  const isDark = useSyncExternalStore(subscribe, getTheme, () => false);
  const navigate = useNavigate();
  const location = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const [editing, setEditing] = useState(false);
  useEffect(() => { if (menu.current) menu.current.open = false; }, [location.pathname]);
  async function signOut() {
    if (menu.current) menu.current.open = false;
    await logout();
    navigate("/");
  }
  return <><header className="study-header">
    <ReferenceBrand onClick={() => navigate(user ? "/dashboard" : "/")} />
    <div className="study-tools">
      <button className="icon-btn" type="button" onClick={toggleTheme} aria-label={isDark ? "Use light theme" : "Use dark theme"}>
        {isDark ? <Sun size={21} /> : <Moon size={21} />}
      </button>
      <Link className="icon-btn" to="/saved" aria-label="Saved questions"><Bookmark size={20} /></Link>
      <Link className="icon-btn" to="/quiz-hub" aria-label="Quizzes"><Zap size={20} /></Link>
      <details className="study-account-menu" ref={menu}>
        <summary className="avatar" aria-label="Account menu">{(profile?.full_name || user?.email || "S")[0].toUpperCase()}</summary>
        <div className="study-account-panel">
          <strong>{profile?.full_name || "Student"}</strong>
          <span>{profile?.faculty} · {profile?.level}</span>
          <button type="button" onClick={() => { if (menu.current) menu.current.open = false; setEditing(true); }}>
            Study details <ChevronDown size={15} />
          </button>
          {isAdmin && <Link to="/admin">Admin dashboard</Link>}
          {(isModifier || isAdmin) && <Link to="/modifier">Content queue</Link>}
          <button type="button" onClick={() => void signOut()}><LogOut size={16} /> Sign out</button>
        </div>
      </details>
    </div>
  </header>{editing && <StudyDetailsDialog onClose={() => setEditing(false)} />}</>;
}

function StudyDetailsDialog({ onClose }: { onClose: () => void }) {
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const [faculty, setFaculty] = useState(profile?.faculty || "");
  const [level, setLevel] = useState(profile?.level || "");
  const [busy, setBusy] = useState(false);
  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!user || !faculty || !level) return;
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ faculty, level }).eq("id", user.id);
    setBusy(false);
    if (error) { toast({ title: "Couldn't save study details", description: error.message, variant: "destructive" }); return; }
    window.location.assign("/dashboard");
  }
  return <StudyDialog title="Study details" open onClose={onClose}>
    <p className="form-caption">Changing your semester keeps your saved questions and course access.</p>
    <form className="study-form" onSubmit={save}>
      <label>Department<select required value={faculty} onChange={e => setFaculty(e.target.value)}>
        <option value="">Select a department</option>
        {facultyCategories.map(category => <optgroup key={category.name} label={category.name}>
          {category.departments.map(dept => <option key={dept}>{dept}</option>)}
        </optgroup>)}
      </select></label>
      <label>Level<select required value={level} onChange={e => setLevel(e.target.value)}>
        <option value="">Select a level</option>{levels.map(item => <option key={item}>{item}</option>)}
      </select></label>
      <button className="btn btn-ink wide" type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
    </form>
  </StudyDialog>;
}

export function StudyDialog({ title, open, onClose, children }: {
  title: string; open: boolean; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    return () => { if (dialog.open) dialog.close(); };
  }, [open]);
  return <dialog ref={ref} className="study-dialog" onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="study-dialog-sheet">
      <div className="study-dialog-head"><h2>{title}</h2>
        <button className="icon-btn" type="button" aria-label="Close" onClick={onClose}><X size={20} /></button>
      </div>
      {children}
    </div>
  </dialog>;
}

export function StudyButton({ children, onClick, disabled = false }: {
  children: ReactNode; onClick: () => void; disabled?: boolean;
}) {
  return <button className="btn btn-ink" type="button" onClick={onClick} disabled={disabled}>{children}</button>;
}

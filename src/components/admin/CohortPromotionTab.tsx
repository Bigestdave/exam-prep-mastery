import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type Profile = { id: string; full_name: string | null; faculty: string | null; level: string | null; created_at: string | null };
const PAGE_SIZE = 50;

export function CohortPromotionTab() {
  const { toast } = useToast();
  const [cutoff, setCutoff] = useState("");
  const [reviewCutoff, setReviewCutoff] = useState("");
  const [profiles, setProfiles] = useState<Profile[] | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);

  async function preview() {
    if (!cutoff) return;
    const boundary = new Date(cutoff + "T00:00:00");
    if (Number.isNaN(boundary.getTime())) return;
    setBusy(true);
    setProfiles(null);
    setSelected(new Set());
    const result: Profile[] = [];
    try {
      for (let offset = 0; ; offset += 500) {
        const { data, error } = await supabase.from("profiles")
          .select("id,full_name,faculty,level,created_at")
          .eq("level", "100L").lt("created_at", boundary.toISOString())
          .order("id").range(offset, offset + 499);
        if (error) throw error;
        result.push(...(data || []));
        if (!data || data.length < 500) break;
      }
      setProfiles(result);
      setReviewCutoff(boundary.toISOString());
      setPage(0);
    } catch (error) {
      toast({ title: "Couldn’t load the cohort", description: String((error as Error).message || error), variant: "destructive" });
    } finally { setBusy(false); }
  }

  async function promote() {
    if (!selected.size || !reviewCutoff || !window.confirm(`Move ${selected.size} selected students from 100L to 200L?`)) return;
    setBusy(true);
    let changed = 0;
    try {
      const ids = [...selected];
      for (let offset = 0; offset < ids.length; offset += 100) {
        const { data, error } = await supabase.from("profiles").update({ level: "200L" })
          .in("id", ids.slice(offset, offset + 100)).eq("level", "100L")
          .lt("created_at", reviewCutoff).select("id");
        if (error) throw error;
        changed += data?.length || 0;
      }
      toast({ title: "Cohort updated", description: `${changed} of ${ids.length} selected profiles moved to 200L.` });
    } catch (error) {
      toast({ title: "Promotion stopped", description: `${changed} profiles moved before the error. Refresh the preview. ${String((error as Error).message || error)}`, variant: "destructive" });
    } finally {
      setProfiles(null);
      setSelected(new Set());
      setBusy(false);
    }
  }

  function toggle(id: string) {
    setSelected(previous => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return <Card>
    <CardHeader><CardTitle className="text-base">Review returning 100L students</CardTitle></CardHeader>
    <CardContent className="space-y-4">
      <p className="text-sm text-muted-foreground">Choose the first day new 100L students started signing up. The preview includes 100L profiles created before midnight on that date in your local time. Review the list before moving anyone.</p>
      <div className="flex flex-wrap items-end gap-2">
        <div className="space-y-1"><Label htmlFor="cohort-cutoff">New intake start date</Label>
          <Input id="cohort-cutoff" type="date" disabled={busy} value={cutoff} onChange={event => {
            setCutoff(event.target.value); setProfiles(null); setSelected(new Set());
          }} /></div>
        <Button disabled={!cutoff || busy} onClick={() => void preview()}>Preview cohort</Button>
      </div>
      {profiles && <>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span>{profiles.length} candidates · {selected.size} selected</span>
          <Button size="sm" variant="outline" onClick={() => setSelected(new Set(profiles.map(p => p.id)))}>Select all</Button>
          <Button size="sm" variant="outline" onClick={() => setSelected(new Set())}>Clear</Button>
        </div>
        <div className="max-h-96 space-y-1 overflow-auto rounded-lg border p-2">
          {profiles.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE).map(profile => <label key={profile.id} className="flex items-start gap-3 border-b p-2 text-sm">
            <input type="checkbox" checked={selected.has(profile.id)} onChange={() => toggle(profile.id)} />
            <span>{profile.full_name || profile.id}<span className="block text-xs text-muted-foreground">{profile.faculty || "No department"} · {profile.created_at ? new Date(profile.created_at).toLocaleDateString() : "No date"}</span></span>
          </label>)}
          {!profiles.length && <p className="p-2 text-sm text-muted-foreground">No matching profiles.</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="text-sm">Page {page + 1} of {Math.max(1, Math.ceil(profiles.length / PAGE_SIZE))}</span>
          <Button size="sm" variant="outline" disabled={(page + 1) * PAGE_SIZE >= profiles.length} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
        <Button disabled={!selected.size || busy} onClick={() => void promote()}>Move selected to 200L</Button>
      </>}
    </CardContent>
  </Card>;
}

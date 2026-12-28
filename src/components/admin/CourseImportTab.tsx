import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, FileJson, Loader2, Plus, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { normalizeCourseCode, parseCourseImport } from "@/lib/course-import";

type Semester = { id: string; name: string; is_active: boolean };
type ExistingCourse = { id: string; code: string; title: string; faculty: string; level: string; semester_id: string };

export function CourseImportTab({ onPublished }: { onPublished?: () => void }) {
  const { toast } = useToast();
  const [semesters, setSemesters] = useState<Semester[]>([]);
  const [selectedSemesterId, setSelectedSemesterId] = useState("");
  const [existingCourses, setExistingCourses] = useState<ExistingCourse[]>([]);
  const [source, setSource] = useState("");
  const [newTermName, setNewTermName] = useState("");
  const [loading, setLoading] = useState(true);
  const [creatingTerm, setCreatingTerm] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [activating, setActivating] = useState(false);
  const [reviewedWarnings, setReviewedWarnings] = useState(false);
  const [dataReady, setDataReady] = useState(false);

  const parsed = useMemo(() => parseCourseImport(source), [source]);
  const errors = parsed.issues.filter(issue => issue.level === "error");
  const warnings = parsed.issues.filter(issue => issue.level === "warning");
  const selectedSemester = semesters.find(semester => semester.id === selectedSemesterId);
  const targetMismatch = selectedSemester ? parsed.courses.some(course => {
    const name = selectedSemester.name.toLowerCase();
    const termNumber = name.includes("first semester") ? 1 : name.includes("second semester") ? 2 : null;
    return termNumber !== null && termNumber !== course.semester_number;
  }) : false;
  const targetNameUnknown = !!selectedSemester && !/first semester|second semester/i.test(selectedSemester.name);
  const currentTargetCount = parsed.courses.reduce((sum, course) => sum + course.departments.filter(department =>
    existingCourses.some(existing => existing.semester_id === selectedSemesterId &&
      normalizeCourseCode(existing.code) === normalizeCourseCode(course.code) &&
      existing.faculty.trim().toLowerCase() === department.trim().toLowerCase() &&
      existing.level.trim().toUpperCase() === course.level.toUpperCase())
  ).length, 0);
  const targetDepartmentCount = parsed.courses.reduce((sum, course) => sum + course.departments.length, 0);
  const canPublish = dataReady && !parsed.fatal && errors.length === 0 && !!selectedSemesterId &&
    !targetMismatch && !targetNameUnknown && (!warnings.length || reviewedWarnings);

  const refreshData = async () => {
    setLoading(true);
    setDataReady(false);
    const [{ data: termRows, error: termError }, { data: courseRows, error: courseError }] = await Promise.all([
      supabase.from("semester_config").select("id, name, is_active").order("created_at", { ascending: false }),
      supabase.from("courses").select("id, code, title, faculty, level, semester_id"),
    ]);
    if (termError || courseError) {
      toast({ title: "Couldn’t load import data", description: termError?.message || courseError?.message, variant: "destructive" });
    } else {
      const available = (termRows || []) as Semester[];
      setSemesters(available);
      setSelectedSemesterId(current => current && available.some(term => term.id === current)
        ? current
        : "");
      setDataReady(true);
    }
    setExistingCourses((courseRows || []) as ExistingCourse[]);
    setLoading(false);
  };

  useEffect(() => { void refreshData(); }, []);

  useEffect(() => { setReviewedWarnings(false); }, [source, selectedSemesterId]);

  async function createInactiveTerm() {
    const name = newTermName.trim();
    if (!name) return;
    if (!/first semester|second semester/i.test(name)) {
      toast({ title: "Add the semester name", description: "Include “First Semester” or “Second Semester” so the course file can be checked against the term.", variant: "destructive" });
      return;
    }
    if (semesters.some(term => term.name.trim().toLowerCase() === name.toLowerCase())) {
      toast({ title: "Semester already exists", description: "Choose the existing term from the list." });
      return;
    }
    setCreatingTerm(true);
    const { data, error } = await supabase.from("semester_config")
      .insert({ name, is_active: false }).select("id, name, is_active").single();
    if (error || !data) {
      toast({ title: "Couldn’t create semester", description: error?.message || "The semester was not saved.", variant: "destructive" });
    } else {
      setSemesters(current => [data as Semester, ...current]);
      setSelectedSemesterId(data.id);
      setNewTermName("");
      toast({ title: "Draft semester created", description: "It stays hidden from students until you activate it." });
    }
    setCreatingTerm(false);
  }

  async function loadFiles(files: FileList | null) {
    if (!files?.length) return;
    const contents = await Promise.all([...files].map(async file => ({ name: file.name, text: await file.text() })));
    const combined = contents.flatMap(({ text }) => {
      try {
        const value: unknown = JSON.parse(text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, ""));
        return Array.isArray(value) ? value : [value];
      } catch {
        return [{ __invalid_file: text }];
      }
    });
    setSource(JSON.stringify(combined, null, 2));
  }

  async function publish() {
    if (!canPublish || !selectedSemesterId) return;
    if (selectedSemester?.is_active && !window.confirm("Publish into the active semester? Students may see these changes immediately.")) return;
    setPublishing(true);
    const upload = parsed.courses.map(({ semester: _semester, ...course }) => course);
    const { data, error } = await supabase.rpc("publish_course_import", {
      p_semester_id: selectedSemesterId,
      p_courses: upload,
    });
    if (error) {
      toast({ title: "Publish failed", description: error.message, variant: "destructive" });
    } else {
      const result = data as { course_rows_written?: number; question_rows_written?: number; semester?: string } | null;
      toast({
        title: "Course batch published",
        description: `${result?.question_rows_written ?? 0} question records saved across ${result?.course_rows_written ?? targetDepartmentCount} department course rows in ${result?.semester || selectedSemester?.name || "the selected term"}.`,
      });
      setSource("");
      setReviewedWarnings(false);
      await refreshData();
      onPublished?.();
    }
    setPublishing(false);
  }

  async function activate() {
    if (!selectedSemester || selectedSemester.is_active) return;
    if (!window.confirm(`Activate ${selectedSemester.name}? The current semester will leave the course lists. Existing purchases and saved questions will be kept.`)) return;
    setActivating(true);
    const { error } = await supabase.rpc("activate_course_semester", { p_semester_id: selectedSemester.id });
    if (error) {
      toast({ title: "Couldn’t activate semester", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Semester activated", description: selectedSemester.name });
      await refreshData();
      onPublished?.();
    }
    setActivating(false);
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base"><FileJson className="h-5 w-5" /> Course content import</CardTitle>
          <p className="text-sm text-muted-foreground">Drop one JSON file per course or paste a single course object or an array. The uploader checks the data before it touches Supabase.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="space-y-2">
              <Label htmlFor="course-import-term">Target semester</Label>
              <Select value={selectedSemesterId} onValueChange={setSelectedSemesterId} disabled={loading || !semesters.length}>
                <SelectTrigger id="course-import-term"><SelectValue placeholder={loading ? "Loading semesters…" : "Select a semester"} /></SelectTrigger>
                <SelectContent>
                  {semesters.map(term => <SelectItem key={term.id} value={term.id}>{term.name}{term.is_active ? " · Active" : " · Draft"}</SelectItem>)}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">New content can be staged in a draft semester. Students keep seeing the current active term until you switch it.</p>
              {selectedSemester && !selectedSemester.is_active && <Button type="button" variant="outline" size="sm"
                disabled={activating || loading} onClick={() => void activate()}>
                {activating ? "Activating…" : "Activate selected semester"}
              </Button>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="course-import-new-term">Create a draft term</Label>
              <div className="flex gap-2">
                <Input id="course-import-new-term" value={newTermName} onChange={event => setNewTermName(event.target.value)} placeholder="e.g. 2026/2027 First Semester" />
                <Button type="button" variant="outline" onClick={() => void createInactiveTerm()} disabled={creatingTerm || !newTermName.trim()}>
                  {creatingTerm ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Plus className="mr-1 h-4 w-4" />Create</>}
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="course-import-files">JSON files</Label>
            <Input id="course-import-files" type="file" accept=".json,application/json" multiple onChange={event => void loadFiles(event.target.files)} />
            <p className="text-xs text-muted-foreground">Files are read in your browser and sent only when you press Publish.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="course-import-json">Course JSON</Label>
            <Textarea id="course-import-json" value={source} onChange={event => setSource(event.target.value)} rows={14}
              className="font-mono text-xs" placeholder={'Paste course JSON here…\n\n{"code":"IRM 114","title":"Principles of Management","level":200,"semester":1,"departments":["Library and Information Science"],"questions":[…]}'} />
          </div>
        </CardContent>
      </Card>

      {parsed.fatal && <Card className="border-destructive/40"><CardContent className="flex gap-3 py-4 text-sm text-destructive"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{parsed.fatal}</CardContent></Card>}

      {!parsed.fatal && parsed.courses.length > 0 && (
        <>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
                <span>Import preview</span>
                <span className="flex flex-wrap gap-2 text-xs font-normal">
                  <Badge variant="secondary">{parsed.courses.length} course{parsed.courses.length === 1 ? "" : "s"}</Badge>
                  <Badge variant="secondary">{parsed.courses.reduce((sum, course) => sum + course.questions.length, 0)} main questions</Badge>
                  <Badge variant="secondary">{targetDepartmentCount} department rows</Badge>
                  {currentTargetCount > 0 && <Badge variant="outline">{currentTargetCount} will update</Badge>}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {targetMismatch && <div className="flex gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"><AlertCircle className="h-4 w-4 shrink-0" />The course file’s semester number does not match the selected term.</div>}
              {targetNameUnknown && <div className="flex gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive"><AlertCircle className="h-4 w-4 shrink-0" />Name the target term with “First Semester” or “Second Semester”.</div>}
              {parsed.courses.map(course => (
                <div key={`${course.code}-${course.level}-${course.semester_number}-${course.departments.join("|")}`} className="rounded-lg border p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold">{course.code} · {course.title}</p>
                      <p className="text-xs text-muted-foreground">{course.level} · Semester {course.semester_number} · {course.departments.join(", ")}</p>
                    </div>
                    <Badge variant="outline">{course.questions.length} questions · {course.quiz.length} quiz items</Badge>
                  </div>
                  <details className="mt-3 border-t pt-3">
                    <summary className="cursor-pointer text-sm font-medium">Review all questions and answers</summary>
                    {course.questions.map(question => (
                      <div key={question.number} className="mt-3 border-t pt-3 text-sm">
                        <p className="text-xs font-medium text-muted-foreground">Question {question.number}</p>
                        <p className="mt-1 whitespace-pre-wrap font-medium">{question.question_text}</p>
                        <p className="mt-2 whitespace-pre-wrap text-muted-foreground">{question.answer_text}</p>
                      </div>
                    ))}
                  </details>
                  {course.quiz.length > 0 && <details className="mt-3 border-t pt-3">
                    <summary className="cursor-pointer text-sm font-medium">Review quiz</summary>
                    {course.quiz.map((item, index) => <div key={index} className="mt-2 text-sm">
                      <p className="font-medium">{index + 1}. {item.question}</p>
                      {item.options.map((option, optionIndex) => <p key={optionIndex} className="text-muted-foreground">
                        {String.fromCharCode(65 + optionIndex)}. {option}{optionIndex === item.correct_index ? " · Correct" : ""}
                      </p>)}
                    </div>)}
                  </details>}
                </div>
              ))}
            </CardContent>
          </Card>

          {(errors.length > 0 || warnings.length > 0) && <Card className={errors.length ? "border-destructive/40" : "border-amber-500/40"}>
            <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-sm"><AlertCircle className="h-4 w-4" /> Review flags</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm">
              {parsed.issues.map((issue, index) => <p key={`${issue.level}-${index}`} className={issue.level === "error" ? "text-destructive" : "text-amber-700 dark:text-amber-300"}>
                <strong>{issue.level === "error" ? "Fix" : "Review"}:</strong> {issue.course ? `${issue.course}: ` : ""}{issue.message}
              </p>)}
              {warnings.length > 0 && errors.length === 0 && <label className="flex items-start gap-2 border-t pt-3 text-sm">
                <input type="checkbox" className="mt-1" checked={reviewedWarnings} onChange={event => setReviewedWarnings(event.target.checked)} />
                <span>I reviewed the source and numbering flags and want to publish this batch.</span>
              </label>}
            </CardContent>
          </Card>}

          <Card>
            <CardContent className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-muted-foreground">
                <p className="flex items-center gap-2 font-medium text-foreground"><CheckCircle2 className="h-4 w-4" />Safe, additive publish</p>
                <p className="mt-1">Question 1 is index 0. Only questions in this batch are inserted or updated; other answers and saved-question records remain as they are.</p>
              </div>
              <Button className="w-full shrink-0 sm:w-auto" onClick={() => void publish()} disabled={!canPublish || publishing || loading}>
                {publishing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Publishing…</> : <><Upload className="mr-2 h-4 w-4" />Publish batch</>}
              </Button>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

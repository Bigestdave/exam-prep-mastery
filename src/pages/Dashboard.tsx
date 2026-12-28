import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Bookmark, ChevronRight, History } from "lucide-react";
import { StudyFrame, StudyHeader } from "@/components/StudyFrame";
import { ReferenceBook, ReferenceScholar } from "@/components/ReferenceArtwork";
import { useAuth } from "@/contexts/AuthContext";
import { useCourses } from "@/hooks/useCourses";
import { useCourseQuestions } from "@/hooks/useCourseQuestions";
import { useStudyProgress } from "@/hooks/useStudyProgress";

export default function Dashboard() {
  const { user, profile, isLoading, purchases } = useAuth();
  const { courses, isLoading: coursesLoading } = useCourses();
  const progress = useStudyProgress(user?.id);
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const visible = courses.filter(c => c.isCurrent && c.faculty === profile?.faculty && c.level === profile?.level);
  const course = visible.find(c => c.id === selected) || visible[0];
  const { questions, isLoading: questionsLoading, error } = useCourseQuestions(course?.id);
  const first = questions.find(q => q.course_id === course?.id && q.question_index === 0);
  const last = progress.last;
  const resume = last && visible.some(c => c.id === last.courseId) && (last.index === 0 || purchases.includes(last.courseId)) ? last : undefined;

  useEffect(() => {
    if (isLoading) return;
    if (!user) navigate("/login", { replace: true });
    else if (profile && (!profile.faculty || !profile.level)) navigate("/onboarding", { replace: true });
  }, [isLoading, user, profile, navigate]);
  if (!isLoading && !user) return null;

  return <StudyFrame>
    <StudyHeader />
    <main className="semester-layout">
      <section className="focus-sheet">
        {resume ? <div className="resume">
          <p className="where-stopped"><History size={17} /> Where you stopped</p>
          <div className="resume-heading"><h1>{resume.prompt}</h1><ReferenceScholar /></div>
          <p className="book-meta">{resume.code} · Question {resume.index + 1}</p>
          <Link className="btn btn-ink wide" to={`/course/${resume.courseId}/answer/${resume.index}`}>Continue reading <ArrowRight size={19} /></Link>
        </div> : <>
          <header className="semester-label"><h1>Your semester</h1>
            {profile && <span className="edit-program">{profile.faculty} · {profile.level}</span>}
          </header>
          <p className="first-free">The first answer in each course is free.</p>
          {visible.length > 1 && (visible.length <= 5
            ? <div className="segments" role="group" aria-label="Course previews">{visible.map(c =>
              <button key={c.id} type="button" aria-pressed={course?.id === c.id} onClick={() => setSelected(c.id)}>
                {course?.id === c.id && <span className="selected-pill" />}{c.code}
              </button>)}</div>
            : <label className="study-select">Course preview
              <select value={course?.id || ""} onChange={e => setSelected(e.target.value)}>
                {visible.map(c => <option value={c.id} key={c.id}>{c.code} · {c.title}</option>)}
              </select>
            </label>)}
          {course && <div className="featured-question">
            {first ? <>
              <p className="book-meta">{course.code} · Question 1</p>
              <h2>{first.question_text}</h2>
              <p className="intro-paragraph">{first.answer_text.match(/^[^.\n]+\.?/)?.[0] || first.answer_text.split("\n")[0]}</p>
              <Link className="btn btn-ink wide" to={`/course/${course.id}/answer/0`}>Read free answer <ArrowRight size={19} /></Link>
            </> : <p className="form-caption">{questionsLoading ? "Loading course preview…" : error ? "Course preview is unavailable. Open the course to try again." : "The first answer is being prepared."}</p>}
          </div>}
        </>}
      </section>
      <section className="library">
        {progress.saved.length > 0 && <div className="saved-shelf">
          <Link className="saved-link" to="/saved"><Bookmark size={19} /> {progress.saved.length} saved {progress.saved.length === 1 ? "question" : "questions"}</Link>
          <Link className="bare" to="/saved/revise">Revise <ChevronRight size={17} /></Link>
        </div>}
        <div className="library-top"><h2>Your courses</h2><Link className="bare" to="/quiz-hub">Quizzes <ChevronRight size={16} /></Link></div>
        {isLoading || coursesLoading ? <p className="form-caption">Loading courses…</p> : visible.length ? <div className="library-list">
          {visible.map((c, index) => <Link className="course-row" key={c.id} to={`/course/${c.id}`}>
            <ReferenceBook index={index % 3} />
            <span className="course-copy"><span className="book-meta">{c.code} · {purchases.includes(c.id) ? "Unlocked" : "Preview"}</span><strong>{c.title}</strong></span>
            <ChevronRight size={17} />
          </Link>)}
        </div> : <p className="form-caption">No courses are available for this semester yet.</p>}
        <Link className="bare study-sub-link" to="/request-course">Request a course <ArrowRight size={16} /></Link>
      </section>
    </main>
  </StudyFrame>;
}

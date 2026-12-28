export type ImportedPart = {
  part: string;
  marks: number | null;
  question: string;
  answer: string;
  explanation?: string;
  key_points?: string[];
  exam_tip?: string;
  from_notes?: string;
};

export type ImportedQuestion = {
  number: number;
  parts: ImportedPart[];
};

export type ImportedQuizQuestion = {
  question: string;
  options: string[];
  correct_index: number;
  explanation?: string;
};

export type ImportedCourse = {
  code: string;
  title: string;
  level: string | number;
  semester: number;
  departments: string[];
  questions: ImportedQuestion[];
  quiz?: ImportedQuizQuestion[];
};

export type PreparedQuestion = {
  number: number;
  question_text: string;
  answer_text: string;
};

export type PreparedCourse = Omit<ImportedCourse, "questions" | "quiz" | "level"> & {
  level: string;
  semester_number: number;
  questions: PreparedQuestion[];
  quiz: ImportedQuizQuestion[];
};

export type ImportIssue = { level: "error" | "warning"; message: string; course?: string };

export type CourseImportResult = {
  courses: PreparedCourse[];
  issues: ImportIssue[];
  fatal?: string;
};

function clean(value: string): string {
  return value
    .replace(/\*\*/g, "")
    .replace(/\[cite(?:\s*:[^\]]*)?\]/gi, "")
    .replace(/—/g, ",")
    .trim();
}

function asText(value: unknown): string {
  return typeof value === "string" ? clean(value) : "";
}

function normalizeLevel(value: string | number): string {
  const text = String(value).trim().toUpperCase();
  const number = text.match(/\d+/)?.[0];
  return number ? `${number}L` : text;
}

function stripExistingPartPrefix(question: string): string {
  return question.replace(/^\s*(?:question\s+\d+\s*[:.)-]?\s*|\d+\s*(?:\([a-z]+\)|[a-z])[.)]?\s+|\d+[.)]\s+)/i, "").trim();
}

function answerForPart(part: ImportedPart): string {
  const sections = [asText(part.answer)];
  const explanation = asText(part.explanation);
  const keyPoints = Array.isArray(part.key_points) ? part.key_points.map(asText).filter(Boolean) : [];
  const examTip = asText(part.exam_tip);
  if (explanation) sections.push(`### Explanation\n${explanation}`);
  if (keyPoints.length) sections.push(`### Key Points\n${keyPoints.map(point => `- ${point}`).join("\n")}`);
  if (examTip) sections.push(`### Exam Writing Tip\n${examTip}`);
  return sections.join("\n\n");
}

function prepareQuestion(question: ImportedQuestion): PreparedQuestion {
  const parts = question.parts;
  const hasMultipleParts = parts.length > 1;
  const questionText = parts.map(part => {
    const label = asText(part.part).toLowerCase();
    const body = stripExistingPartPrefix(asText(part.question));
    const marks = Number.isInteger(part.marks) && part.marks !== null ? ` (${part.marks} marks)` : "";
    return `${hasMultipleParts && label ? `${label}. ` : ""}${body}${marks}`;
  }).join("\n");
  const answerText = parts.map(part => {
    const label = asText(part.part).toLowerCase();
    const body = answerForPart(part);
    return `${hasMultipleParts && label ? `${label}. ` : ""}${body}`;
  }).join("\n\n");
  return { number: question.number, question_text: questionText, answer_text: answerText };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function validPartOrder(parts: ImportedPart[]): boolean {
  if (parts.length <= 1) return true;
  const labels = parts.map(part => asText(part.part).toLowerCase());
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const start = labels[0] === "i" ? ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"] : [...letters];
  return labels.every((label, index) => label === start[index]);
}

export function parseCourseImport(source: string): CourseImportResult {
  const issues: ImportIssue[] = [];
  const trimmed = source.replace(/^\uFEFF/, "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  if (!trimmed) return { courses: [], issues, fatal: "Paste a course JSON object or an array of course objects." };

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (error) {
    return { courses: [], issues, fatal: error instanceof Error ? `Invalid JSON: ${error.message}` : "Invalid JSON." };
  }

  const rawCourses = Array.isArray(parsed) ? parsed : [parsed];
  if (!rawCourses.length || rawCourses.some(course => !isObject(course))) {
    return { courses: [], issues, fatal: "Use one course object or an array of course objects." };
  }
  if (rawCourses.length > 30) return { courses: [], issues, fatal: "Publish at most 30 courses in one batch." };

  const courses: PreparedCourse[] = [];
  const seenCourseKeys = new Set<string>();
  const seenDepartmentKeys = new Set<string>();

  rawCourses.forEach((raw, courseIndex) => {
    const item = raw as Record<string, unknown>;
    const code = asText(item.code).replace(/\s+/g, " ").toUpperCase();
    const title = asText(item.title);
    const level = typeof item.level === "string" || typeof item.level === "number" ? normalizeLevel(item.level) : "";
    const semester = Number(item.semester);
    const departments = Array.isArray(item.departments) ? [...new Set(item.departments.map(asText).filter(Boolean))] : [];
    const courseLabel = code || `Course ${courseIndex + 1}`;
    const addError = (message: string) => issues.push({ level: "error", course: courseLabel, message });
    const addWarning = (message: string) => issues.push({ level: "warning", course: courseLabel, message });

    if (!code) addError("Course code is required.");
    if (!title) addError("Course title is required.");
    if (!level) addError("Course level is required.");
    if (semester !== 1 && semester !== 2) addError("semester must be 1 or 2.");
    if (!departments.length) addError("Add at least one department.");
    const key = `${code.replace(/[^A-Z0-9]/g, "")}|${level}|${semester}|${departments.slice().sort().join("|")}`;
    if (seenCourseKeys.has(key)) addError("This course and department group is duplicated in the batch.");
    seenCourseKeys.add(key);
    for (const department of departments) {
      const departmentKey = `${normalizeCourseCode(code)}|${department.toLowerCase()}`;
      if (seenDepartmentKeys.has(departmentKey)) addError(`${department} appears more than once for this course.`);
      seenDepartmentKeys.add(departmentKey);
    }

    if (!Array.isArray(item.questions) || !item.questions.length) {
      addError("Add at least one tutorial question.");
      return;
    }

    const questions: ImportedQuestion[] = [];
    const numbers = new Set<number>();
    for (const [questionIndex, rawQuestion] of item.questions.entries()) {
      if (!isObject(rawQuestion)) { addError(`Question entry ${questionIndex + 1} is not an object.`); continue; }
      const number = Number(rawQuestion.number);
      if (!Number.isInteger(number) || number < 1 || number > 5000) { addError(`Question entry ${questionIndex + 1} needs a number from 1 to 5000.`); continue; }
      if (numbers.has(number)) addError(`Question ${number} appears more than once.`);
      numbers.add(number);
      if (!Array.isArray(rawQuestion.parts) || !rawQuestion.parts.length) { addError(`Question ${number} has no parts.`); continue; }

      const parts: ImportedPart[] = [];
      for (const [partIndex, rawPart] of rawQuestion.parts.entries()) {
        if (!isObject(rawPart)) { addError(`Question ${number}, part ${partIndex + 1} is not an object.`); continue; }
        const part = asText(rawPart.part).toLowerCase();
        const marks = rawPart.marks === null || rawPart.marks === undefined || rawPart.marks === "" ? null : Number(rawPart.marks);
        const questionText = asText(rawPart.question);
        const answer = asText(rawPart.answer);
        if (rawPart.marks !== null && rawPart.marks !== undefined && rawPart.marks !== "" && (!Number.isInteger(marks) || marks! <= 0)) {
          addError(`Question ${number}, part ${part || partIndex + 1} has invalid marks; use a positive integer or null.`);
        }
        if (!questionText) addError(`Question ${number}, part ${part || partIndex + 1} has an empty question.`);
        if (!answer) addError(`Question ${number}, part ${part || partIndex + 1} has an empty answer.`);
        const fromNotes = asText(rawPart.from_notes).toLowerCase();
        if (fromNotes !== "yes") addWarning(`Question ${number}${part ? part : ""} is from_notes “${fromNotes || "missing"}”; review it against the course materials.`);
        parts.push({
          part,
          marks: Number.isInteger(marks) && marks! > 0 ? marks! : null,
          question: questionText,
          answer,
          explanation: asText(rawPart.explanation),
          key_points: Array.isArray(rawPart.key_points) ? rawPart.key_points.map(asText).filter(Boolean) : [],
          exam_tip: asText(rawPart.exam_tip),
          from_notes: fromNotes,
        });
      }
      if (parts.length > 1 && parts.some(part => !part.part)) addError(`Question ${number} has multiple parts but one or more part labels are blank.`);
      if (parts.length > 32) addError(`Question ${number} has more than 32 parts.`);
      if (!validPartOrder(parts)) addError(`Question ${number} parts must be ordered a, b, c… (or i, ii, iii…).`);
      questions.push({ number, parts });
    }

    const sortedNumbers = [...numbers].sort((a, b) => a - b);
    const gaps = sortedNumbers.slice(1).flatMap((number, index) => {
      const previous = sortedNumbers[index];
      return number > previous + 1 ? Array.from({ length: number - previous - 1 }, (_, gap) => previous + gap + 1) : [];
    });
    if (gaps.length) addWarning(`Question numbers skip ${gaps.join(", ")}; confirm these are intentional partial uploads.`);

    const quiz: ImportedQuizQuestion[] = [];
    if (item.quiz !== undefined && item.quiz !== null) {
      if (!Array.isArray(item.quiz)) addError("quiz must be an array when provided.");
      else item.quiz.forEach((rawQuiz, quizIndex) => {
        if (!isObject(rawQuiz)) { addError(`Quiz item ${quizIndex + 1} is not an object.`); return; }
        const question = asText(rawQuiz.question);
        const options = Array.isArray(rawQuiz.options) ? rawQuiz.options.map(asText) : [];
        const correctIndex = Number(rawQuiz.correct_index);
        if (!question) addError(`Quiz item ${quizIndex + 1} has no question text.`);
        if (options.length !== 4 || options.some(option => !option)) addError(`Quiz item ${quizIndex + 1} needs four non-empty options.`);
        if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) addError(`Quiz item ${quizIndex + 1} needs a correct_index from 0 to 3.`);
        quiz.push({ question, options, correct_index: correctIndex, explanation: asText(rawQuiz.explanation) });
      });
      if (quiz.length && !numbers.has(1)) addWarning("Quiz will be attached to Question 1. If Question 1 is not already in this course, publish Question 1 with this batch first.");
    }

    courses.push({
      code,
      title,
      level,
      semester_number: semester,
      semester,
      departments,
      questions: questions.map(prepareQuestion),
      quiz,
    });
  });

  if (courses.reduce((sum, course) => sum + course.questions.length, 0) > 2500) {
    issues.push({ level: "error", message: "A batch can contain at most 2,500 question records." });
  }
  return { courses, issues };
}

export function normalizeCourseCode(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

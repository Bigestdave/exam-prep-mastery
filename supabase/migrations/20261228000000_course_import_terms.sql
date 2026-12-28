-- Associate course instances with semesters while retaining all existing IDs.
ALTER TABLE public.courses ADD COLUMN IF NOT EXISTS semester_id uuid REFERENCES public.semester_config(id);

DO $$
DECLARE current_term uuid;
BEGIN
  SELECT id INTO STRICT current_term FROM public.semester_config WHERE is_active;
  UPDATE public.courses SET semester_id = current_term WHERE semester_id IS NULL;
END $$;

ALTER TABLE public.courses ALTER COLUMN semester_id SET NOT NULL;
ALTER TABLE public.courses DROP CONSTRAINT IF EXISTS courses_code_faculty_unique;
CREATE UNIQUE INDEX IF NOT EXISTS courses_code_faculty_semester_unique
  ON public.courses (upper(regexp_replace(code, '[^a-zA-Z0-9]', '', 'g')), lower(btrim(faculty)), semester_id);

-- Existing course creation forms continue to use the active semester.
CREATE OR REPLACE FUNCTION public.assign_current_course_semester() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.semester_id IS NULL THEN
    SELECT id INTO STRICT NEW.semester_id FROM public.semester_config WHERE is_active;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS assign_current_course_semester ON public.courses;
CREATE TRIGGER assign_current_course_semester
  BEFORE INSERT ON public.courses FOR EACH ROW
  EXECUTE FUNCTION public.assign_current_course_semester();

-- One transaction per batch. Existing question IDs and other content are retained.
CREATE OR REPLACE FUNCTION public.publish_course_import(p_semester_id uuid, p_courses jsonb)
RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE
  term_name text;
  course jsonb;
  department text;
  question jsonb;
  existing public.courses%ROWTYPE;
  target_id uuid;
  course_count integer := 0;
  question_count integer := 0;
  q_number integer;
  term_number integer;
  quiz jsonb;
BEGIN
  SELECT name INTO STRICT term_name FROM public.semester_config WHERE id = p_semester_id;
  term_number := CASE WHEN term_name ILIKE '%First Semester%' THEN 1
                      WHEN term_name ILIKE '%Second Semester%' THEN 2 ELSE 0 END;
  IF jsonb_typeof(p_courses) IS DISTINCT FROM 'array' OR jsonb_array_length(p_courses) NOT BETWEEN 1 AND 30 THEN
    RAISE EXCEPTION 'Provide between 1 and 30 courses';
  END IF;
  FOR course IN SELECT value FROM jsonb_array_elements(p_courses) LOOP
    IF coalesce(btrim(course->>'code'), '') = '' OR coalesce(btrim(course->>'title'), '') = ''
       OR coalesce(btrim(course->>'level'), '') = '' OR term_number = 0
       OR (course->>'semester_number')::integer IS DISTINCT FROM term_number THEN
      RAISE EXCEPTION 'Course details or semester do not match the selected term';
    END IF;
    IF jsonb_typeof(course->'departments') IS DISTINCT FROM 'array'
       OR jsonb_array_length(course->'departments') = 0
       OR jsonb_typeof(course->'questions') IS DISTINCT FROM 'array'
       OR jsonb_array_length(course->'questions') = 0 THEN
      RAISE EXCEPTION 'Each course needs departments and questions';
    END IF;
    FOR department IN SELECT value FROM jsonb_array_elements_text(course->'departments') LOOP
      IF btrim(department) = '' THEN RAISE EXCEPTION 'Department cannot be empty'; END IF;
      SELECT * INTO existing FROM public.courses c
      WHERE c.semester_id = p_semester_id
        AND upper(regexp_replace(c.code, '[^a-zA-Z0-9]', '', 'g')) = upper(regexp_replace(course->>'code', '[^a-zA-Z0-9]', '', 'g'))
        AND lower(btrim(c.faculty)) = lower(btrim(department))
      FOR UPDATE;
      IF FOUND THEN
        IF upper(btrim(existing.level)) <> upper(btrim(course->>'level'))
           OR lower(btrim(existing.title)) <> lower(btrim(course->>'title')) THEN
          RAISE EXCEPTION 'Existing course details differ for % in %', course->>'code', department;
        END IF;
        target_id := existing.id;
      ELSE
        INSERT INTO public.courses (code, title, faculty, level, semester_id, price)
        VALUES (btrim(course->>'code'), btrim(course->>'title'), btrim(department), btrim(course->>'level'), p_semester_id, 1000)
        RETURNING id INTO target_id;
      END IF;
      course_count := course_count + 1;
      FOR question IN SELECT value FROM jsonb_array_elements(course->'questions') LOOP
        q_number := (question->>'number')::integer;
        IF q_number IS NULL OR q_number NOT BETWEEN 1 AND 5000
          OR coalesce(btrim(question->>'question_text'), '') = ''
          OR coalesce(btrim(question->>'answer_text'), '') = '' THEN
          RAISE EXCEPTION 'Invalid question in %', course->>'code';
        END IF;
        INSERT INTO public.course_questions (course_id, question_index, question_text, answer_text, status)
        VALUES (target_id, q_number - 1, question->>'question_text', question->>'answer_text', 'published')
        ON CONFLICT (course_id, question_index) DO UPDATE
          SET question_text = EXCLUDED.question_text, answer_text = EXCLUDED.answer_text,
              status = 'published', updated_at = now();
        question_count := question_count + 1;
      END LOOP;
      quiz := course->'quiz';
      IF jsonb_typeof(quiz) = 'array' AND jsonb_array_length(quiz) > 0 THEN
        UPDATE public.course_questions SET content = jsonb_set(coalesce(content, '{}'::jsonb), '{quizzes}', quiz, true),
          updated_at = now() WHERE course_id = target_id AND question_index = 0;
        IF NOT FOUND THEN RAISE EXCEPTION 'Question 1 is required for the quiz in %', course->>'code'; END IF;
      END IF;
    END LOOP;
  END LOOP;
  RETURN jsonb_build_object('semester', term_name, 'course_rows_written', course_count, 'question_rows_written', question_count);
END $$;

-- Switching is separate from publishing and leaves previous course records intact.
CREATE OR REPLACE FUNCTION public.activate_course_semester(p_semester_id uuid) RETURNS void
LANGUAGE plpgsql AS $$
BEGIN
  PERFORM 1 FROM public.semester_config WHERE id = p_semester_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Semester not found'; END IF;
  IF NOT EXISTS (SELECT 1 FROM public.courses WHERE semester_id = p_semester_id) THEN
    RAISE EXCEPTION 'Add courses before activating the semester';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.courses c WHERE c.semester_id = p_semester_id
    AND NOT EXISTS (SELECT 1 FROM public.course_questions q WHERE q.course_id = c.id AND q.question_index = 0 AND q.status = 'published')
  ) THEN RAISE EXCEPTION 'Every course needs a published first question before activation'; END IF;
  UPDATE public.semester_config SET is_active = false WHERE is_active;
  UPDATE public.semester_config SET is_active = true WHERE id = p_semester_id;
END $$;

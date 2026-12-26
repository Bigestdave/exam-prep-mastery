-- Study bookmarks and the most recent question live on the existing profile.
-- Only course IDs and question indexes are stored.
alter table public.profiles add column if not exists study_progress jsonb;

create or replace function public.update_study_progress(
  p_user_id uuid,
  p_operation text,
  p_course_id uuid,
  p_question_index integer
) returns void
language plpgsql
as $$
declare
  progress jsonb;
  saved jsonb;
  mark jsonb;
begin
  if p_question_index is null or p_question_index < 0 or p_course_id is null then
    raise exception 'Invalid study question';
  end if;

  select coalesce(study_progress, '{"saved":[]}'::jsonb)
    into progress
    from public.profiles
    where id = p_user_id
    for update;

  if not found then
    raise exception 'Student profile unavailable';
  end if;

  mark := jsonb_build_object('courseId', p_course_id::text, 'index', p_question_index);
  saved := coalesce(progress -> 'saved', '[]'::jsonb);

  if p_operation = 'save' then
    if not saved @> jsonb_build_array(mark) then
      saved := jsonb_build_array(mark) || saved;
    end if;
    progress := jsonb_set(progress, '{saved}', saved, true);
  elsif p_operation = 'remove' then
    select coalesce(jsonb_agg(item), '[]'::jsonb)
      into saved
      from jsonb_array_elements(saved) as item
      where item <> mark;
    progress := jsonb_set(progress, '{saved}', saved, true);
  elsif p_operation = 'visit' then
    progress := jsonb_set(progress, '{last}', mark, true);
  else
    raise exception 'Unknown study operation';
  end if;

  update public.profiles set study_progress = progress where id = p_user_id;
end;
$$;

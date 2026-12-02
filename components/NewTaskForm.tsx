'use client';
import { useFormState } from 'react-dom';
import { createTask } from '@/app/tasks/actions';

export function NewTaskForm() {
  const [state, formAction] = useFormState(createTask, {
    ok: false,
    errors: {},
  });

  return (
    <form action={formAction}>
      <label htmlFor="title">Task title</label>
      <input id="title" name="title" />

      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" />

      <button type="submit">Add task</button>
      {state.errors.title?.map((error) => <p key={error}>{error}</p>)}
      {state.errors.note?.map((error) => <p key={error}>{error}</p>)}
      {state.ok && <p>Task added.</p>}
    </form>
  );
}

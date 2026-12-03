# Task Board Bug Notes

These notes explain each bug, its cause, the fix, and how to check it.

## Fixed bugs

| Problem | Boundary | Cause | Fix | Commit message |
|---|---|---|---|---|
| The task list showed a server error. | Server to client | `TaskCard` uses React state, so it must run in the browser. | Added `'use client'` to `TaskCard`. | `Complete task board core and stretch fixes` |
| A new task did not appear in the list. | Browser to server | The form did not call the Server Action, and the title input had no `name`. | Connected the form to `createTask` and added `name="title"`. | `Complete task board core and stretch fixes` |
| A blank note was rejected. | Input to schema | A blank input is sent as an empty string. | The schema now accepts a blank or whitespace-only note as `undefined`. | `Complete task board core and stretch fixes` |
| A task detail page showed 404. | URL to store | The task ID in the URL is text, but the store expects a number. | Convert the ID to a number before calling `store.get`. | `Complete task board core and stretch fixes` |
| The task list did not update after adding a task. | Store to screen | The `/tasks` page was not revalidated after saving. | Call `revalidatePath('/tasks')` after saving the task. | `Revalidate task list and disable submit while saving` |

## Checks

| Check | Steps | Expected result | Result |
|---|---|---|---|
| Open the page and add a task | Open `/tasks`, enter a title and note, then select **Add task**. | The task appears in the list without a manual refresh. | Pass |
| Refresh the page | Press F5 after adding a task. | The task stays in the list. | Pass |
| Empty title | Leave the title blank and select **Add task**. | A title error appears below the field. | Pass |
| Blank note | Enter a title, leave the note blank, and add the task. | The task is added without a note error. | Pass |
| Task details | Select a task title. | The detail page shows the task name, status, and **Back to tasks** link. | Pass |
| Keyboard use | Reload the page, use Tab to focus the title, type a task, tab to the button, and press Enter. | The task is added, and the title, note, and button show keyboard focus. | Pass |
| Pending button | Add a temporary 1.5-second delay to the action, then add a task and double-click quickly. | The button shows `Adding...`, becomes disabled, and only one task is added. The temporary delay is removed after the check. | Pass |
| Accessible error | Submit an empty title and inspect the field and error attributes. | The error uses `role="status"` and `aria-live="polite"`; the field links to it with `aria-describedby`. | Pass |
| Empty list | Temporarily clear the starting tasks and reload the page. | The page shows “No tasks yet.” The starting tasks are restored after the check. | Pass |
| Loading message | Temporarily delay `store.all()` by 1.5 seconds and reload the page. | “Loading tasks...” appears while the data loads. The delay is removed after the check. | Pass |

## Final checks

- `npm run typecheck` passed.
- `npm run build` passed.
- Temporary test delays and the empty starting list were removed.
- Tasks are stored in memory. Restarting the development server clears tasks added during testing.

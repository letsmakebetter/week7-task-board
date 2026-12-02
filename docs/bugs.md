# Bug Fix Notes

I used the lab steps to find where each problem happened and fix its cause.

## 1. Task card caused a server error

- **Symptom:** The tasks page showed a server error.
- **Boundary:** Server to client.
- **Cause:** `TaskCard` uses React state to show or hide a note, so it needs to run as a client component.
- **Fix:** I added `'use client'` to `components/TaskCard.tsx`.

## 2. New tasks did not reach the store

- **Symptom:** Clicking Add task only changed the form's local list. The task was not added to the tasks page.
- **Boundary:** Browser to server.
- **Cause:** The form handled submit in the browser and did not call the Server Action. The title input also had no `name`.
- **Fix:** I connected the form to `createTask` with `useFormState`, gave the title input `name="title"`, and removed the local-only submit behavior.

## 3. An empty note was rejected

- **Symptom:** The form said "Note cannot be empty" even though the note is optional.
- **Boundary:** Input to schema.
- **Cause:** A blank input is sent as an empty string. The schema treated it as a note that failed the minimum length check.
- **Fix:** I made the schema convert an empty or whitespace-only note to `undefined`. A note can now be left blank.

## 4. Task detail pages showed a 404

- **Symptom:** Clicking a task title opened a 404 page.
- **Boundary:** URL to store lookup.
- **Cause:** The task ID from the URL is a string, but the store looks up tasks using a number.
- **Fix:** I changed the route parameter type to `string` and converted it with `Number(params.id)` before calling `store.get`.

## Checks I ran

- Added a task and saw it in the list, including its note.
- Refreshed the page and confirmed the task stayed in the list.
- Submitted an empty title and saw the required-title error.
- Left the optional note blank and added a task.
- Clicked a task title and opened its detail page.
- Used Tab and Enter to add a task, and saw the visible focus outline.
- Ran `npm run typecheck` and `npm run build`; both completed successfully.

## Stretch improvements

- Linked title and note error messages to their inputs with `aria-describedby`.
- Added `role="status"` and `aria-live="polite"` so assistive technology can announce errors.
- Added an empty-list message to the tasks page.
- Added a loading message while the tasks page is loading.

The Stretch features are implemented. I still need to check the error description in the browser's Accessibility panel, and temporarily empty the store and delay `store.all()` to see the empty and loading states. I will remove those temporary changes after checking them.

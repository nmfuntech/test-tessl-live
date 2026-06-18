---
name: Habit Management
description: Create, edit, and delete habits with name and color
targets:
  - ../src/hooks/useHabits.js
  - ../src/components/HabitForm.jsx
  - ../src/components/HabitList.jsx
---

# Habit Management

Each habit has a unique auto-generated `id`, a `name` (string), and a `color` (CSS color string). Habits are persisted in `localStorage` under the key `habits`.

## Create

- Submitting a valid name and color adds a new habit to the list
  `[@test] ../src/__tests__/habit-management/create.test.js`
- Name is required; submitting an empty name shows a validation error and does not save
  `[@test] ../src/__tests__/habit-management/create.test.js`
- Color is required; no default is applied silently — the form must prompt the user to pick one
  `[@test] ../src/__tests__/habit-management/create.test.js`
- A newly created habit has an empty completions history
  `[@test] ../src/__tests__/habit-management/create.test.js`

## Edit

- Changing name or color of an existing habit updates it in localStorage and in the UI
  `[@test] ../src/__tests__/habit-management/edit.test.js`
- Editing does not affect the habit's completions history or streak
  `[@test] ../src/__tests__/habit-management/edit.test.js`
- Saving with an empty name shows a validation error and does not save
  `[@test] ../src/__tests__/habit-management/edit.test.js`

## Delete

- Deleting a habit removes it and all its completions history from localStorage
  `[@test] ../src/__tests__/habit-management/delete.test.js`
- Deleted habits do not appear in the list or in any other view
  `[@test] ../src/__tests__/habit-management/delete.test.js`

## Persistence

- All habits survive a full page reload (read from localStorage on mount)
  `[@test] ../src/__tests__/habit-management/persistence.test.js`


---
name: Completion Tracking
description: Daily check/uncheck of habits and streak calculation
targets:
  - ../src/hooks/useCompletions.js
  - ../src/components/HabitRow.jsx
---

# Completion Tracking

Completions are stored in `localStorage` under the key `completions` as a map of `{ [habitId]: string[] }` where each string is an ISO date (`YYYY-MM-DD`).

## Daily check / uncheck

- Clicking the completion button for today marks the habit as done for today
  `[@test] ../src/__tests__/completion-tracking/toggle.test.js`
- Clicking the completion button again on the same day removes today's completion (undo)
  `[@test] ../src/__tests__/completion-tracking/toggle.test.js`
- The button reflects the current state (checked / unchecked) on load
  `[@test] ../src/__tests__/completion-tracking/toggle.test.js`
- Completions for past days cannot be toggled from the UI
  `[@test] ../src/__tests__/completion-tracking/toggle.test.js`

## Streak calculation

- Streak is the count of consecutive days ending today where the habit was completed
  `[@test] ../src/__tests__/completion-tracking/streak.test.js`
- If today is not yet completed, the streak is 0 — even if yesterday was completed
  `[@test] ../src/__tests__/completion-tracking/streak.test.js`
- Skipping any single day resets the streak to 0 for all subsequent days
  `[@test] ../src/__tests__/completion-tracking/streak.test.js`
- A habit with no completions has a streak of 0
  `[@test] ../src/__tests__/completion-tracking/streak.test.js`
- Completing today after a gap starts a new streak of 1
  `[@test] ../src/__tests__/completion-tracking/streak.test.js`

## Persistence

- Completions survive a full page reload
  `[@test] ../src/__tests__/completion-tracking/persistence.test.js`


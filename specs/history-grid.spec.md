---
name: History Grid
description: GitHub-style contribution grid showing habit completion history
targets:
  - ../src/components/HistoryGrid.jsx
---

# History Grid

Each habit displays a scrollable grid of day cells modelled on the GitHub contributions graph: columns are weeks (Sunday → Saturday), rows are days of the week.

## Layout

- The grid shows the last 52 weeks (364 days) up to and including today
  `[@test] ../src/__tests__/history-grid/layout.test.jsx`
- Columns represent weeks ordered left (oldest) to right (newest)
  `[@test] ../src/__tests__/history-grid/layout.test.jsx`
- Each cell represents a single calendar day
  `[@test] ../src/__tests__/history-grid/layout.test.jsx`

## Cell states

- A day the habit was completed renders with the habit's color at full opacity
  `[@test] ../src/__tests__/history-grid/cell-states.test.jsx`
- A day the habit was not completed renders with a neutral/empty style
  `[@test] ../src/__tests__/history-grid/cell-states.test.jsx`
- Future days are not shown
  `[@test] ../src/__tests__/history-grid/cell-states.test.jsx`
- Hovering a cell shows a tooltip with the date and completion status (in English: "completed" / "not completed")
  `[@test] ../src/__tests__/history-grid/cell-states.test.jsx`

## Reactivity

- Toggling today's completion immediately updates the corresponding cell without a page reload
  `[@test] ../src/__tests__/history-grid/reactivity.test.jsx`


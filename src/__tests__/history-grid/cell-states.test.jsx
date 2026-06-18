import { render } from '@testing-library/react'
import { HistoryGrid } from '../../components/HistoryGrid'
import { localDateStr } from '../../utils/dateUtils'

const TODAY = localDateStr()
const HABIT_COLOR = '#22c55e'

test('completed day renders with habit color', () => {
  const { container } = render(<HistoryGrid color={HABIT_COLOR} completionDates={[TODAY]} />)
  const todayCell = [...container.querySelectorAll('[title]')].find(el =>
    el.getAttribute('title').startsWith(TODAY)
  )
  expect(todayCell.style.background).toBe('rgb(34, 197, 94)')
})

test('non-completed day renders with neutral style', () => {
  const { container } = render(<HistoryGrid color={HABIT_COLOR} completionDates={[]} />)
  const todayCell = [...container.querySelectorAll('[title]')].find(el =>
    el.getAttribute('title').startsWith(TODAY)
  )
  expect(todayCell.style.background).toBe('rgb(229, 231, 235)')
})

test('each cell has a tooltip with date and status', () => {
  const { container } = render(<HistoryGrid color={HABIT_COLOR} completionDates={[TODAY]} />)
  const todayCell = [...container.querySelectorAll('[title]')].find(el =>
    el.getAttribute('title').startsWith(TODAY)
  )
  expect(todayCell.getAttribute('title')).toContain('completato')
})

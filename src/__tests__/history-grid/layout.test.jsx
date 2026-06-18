import { render } from '@testing-library/react'
import { HistoryGrid } from '../../components/HistoryGrid'

test('renders 364 day cells', () => {
  const { container } = render(<HistoryGrid color="#3b82f6" completionDates={[]} />)
  // Grid cells: 7 rows × 52 cols = 364 days + pad cells. Count divs with title attribute (day cells).
  const dayCells = container.querySelectorAll('[title]')
  expect(dayCells.length).toBe(364)
})

test('oldest date appears before newest', () => {
  const { container } = render(<HistoryGrid color="#3b82f6" completionDates={[]} />)
  const cells = [...container.querySelectorAll('[title]')]
  const first = cells[0].getAttribute('title')
  const last = cells[cells.length - 1].getAttribute('title')
  expect(first < last).toBe(true)
})

test('does not render future days', () => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const futureDate = tomorrow.toISOString().slice(0, 10)
  const { container } = render(<HistoryGrid color="#3b82f6" completionDates={[]} />)
  const titles = [...container.querySelectorAll('[title]')].map(el => el.getAttribute('title'))
  expect(titles.some(t => t.startsWith(futureDate))).toBe(false)
})

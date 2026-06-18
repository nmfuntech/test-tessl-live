import { renderHook, act } from '@testing-library/react'
import { useCompletions } from '../../hooks/useCompletions'
import { localDateStr } from '../../utils/dateUtils'

const TODAY = localDateStr()

beforeEach(() => localStorage.clear())

test('toggling marks habit as done for today', () => {
  const { result } = renderHook(() => useCompletions())
  act(() => { result.current.toggle('h1') })
  expect(result.current.isCompletedToday('h1')).toBe(true)
})

test('toggling again removes today completion (undo)', () => {
  const { result } = renderHook(() => useCompletions())
  act(() => { result.current.toggle('h1') })
  act(() => { result.current.toggle('h1') })
  expect(result.current.isCompletedToday('h1')).toBe(false)
})

test('button state reflects current completion on load', () => {
  localStorage.setItem('completions', JSON.stringify({ h1: [TODAY] }))
  const { result } = renderHook(() => useCompletions())
  expect(result.current.isCompletedToday('h1')).toBe(true)
})

test('past completions are preserved when toggling today', () => {
  const past = '2020-01-01'
  localStorage.setItem('completions', JSON.stringify({ h1: [past] }))
  const { result } = renderHook(() => useCompletions())
  act(() => { result.current.toggle('h1') })
  expect(result.current.getCompletionDates('h1')).toContain(past)
  expect(result.current.getCompletionDates('h1')).toContain(TODAY)
})

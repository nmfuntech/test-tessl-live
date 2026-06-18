import { renderHook, act } from '@testing-library/react'
import { useCompletions } from '../../hooks/useCompletions'

beforeEach(() => localStorage.clear())

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

test('streak counts consecutive days ending today', () => {
  const dates = [daysAgo(2), daysAgo(1), daysAgo(0)]
  localStorage.setItem('completions', JSON.stringify({ h1: dates }))
  const { result } = renderHook(() => useCompletions())
  expect(result.current.getStreak('h1')).toBe(3)
})

test('streak is 0 if today is not completed', () => {
  localStorage.setItem('completions', JSON.stringify({ h1: [daysAgo(1)] }))
  const { result } = renderHook(() => useCompletions())
  expect(result.current.getStreak('h1')).toBe(0)
})

test('streak resets to 0 when a day is skipped', () => {
  localStorage.setItem('completions', JSON.stringify({ h1: [daysAgo(3), daysAgo(0)] }))
  const { result } = renderHook(() => useCompletions())
  expect(result.current.getStreak('h1')).toBe(1)
})

test('habit with no completions has streak 0', () => {
  const { result } = renderHook(() => useCompletions())
  expect(result.current.getStreak('h1')).toBe(0)
})

test('completing today after a gap starts streak of 1', () => {
  localStorage.setItem('completions', JSON.stringify({ h1: [daysAgo(5)] }))
  const { result } = renderHook(() => useCompletions())
  act(() => { result.current.toggle('h1') })
  expect(result.current.getStreak('h1')).toBe(1)
})

import { renderHook, act } from '@testing-library/react'
import { useHabits } from '../../hooks/useHabits'
import { useCompletions } from '../../hooks/useCompletions'

beforeEach(() => localStorage.clear())

test('removes the habit from the list', () => {
  const { result } = renderHook(() => useHabits())
  act(() => { result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  const id = result.current.habits[0].id
  act(() => { result.current.deleteHabit(id) })
  expect(result.current.habits).toHaveLength(0)
})

test('removing a habit also removes its completions', () => {
  const habits = renderHook(() => useHabits())
  const completions = renderHook(() => useCompletions())
  act(() => { habits.result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  const id = habits.result.current.habits[0].id
  act(() => { completions.result.current.toggle(id) })
  act(() => { habits.result.current.deleteHabit(id) })
  act(() => { completions.result.current.deleteHabitCompletions(id) })
  expect(completions.result.current.getCompletionDates(id)).toHaveLength(0)
})

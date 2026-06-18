import { renderHook, act } from '@testing-library/react'
import { useHabits } from '../../hooks/useHabits'
import { useCompletions } from '../../hooks/useCompletions'

beforeEach(() => localStorage.clear())

test('updates name and color', () => {
  const { result } = renderHook(() => useHabits())
  act(() => { result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  const id = result.current.habits[0].id
  act(() => { result.current.updateHabit(id, { name: 'Nuoto', color: '#3b82f6' }) })
  expect(result.current.habits[0]).toMatchObject({ name: 'Nuoto', color: '#3b82f6' })
})

test('editing does not affect completions history', () => {
  const habits = renderHook(() => useHabits())
  const completions = renderHook(() => useCompletions())
  act(() => { habits.result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  const id = habits.result.current.habits[0].id
  act(() => { completions.result.current.toggle(id) })
  act(() => { habits.result.current.updateHabit(id, { name: 'Nuoto', color: '#3b82f6' }) })
  expect(completions.result.current.getCompletionDates(id)).toHaveLength(1)
})

test('throws when saving with empty name', () => {
  const { result } = renderHook(() => useHabits())
  act(() => { result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  const id = result.current.habits[0].id
  expect(() => act(() => { result.current.updateHabit(id, { name: '' }) })).toThrow()
})

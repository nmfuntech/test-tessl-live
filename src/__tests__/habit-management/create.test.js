import { renderHook, act } from '@testing-library/react'
import { useHabits } from '../../hooks/useHabits'

beforeEach(() => localStorage.clear())

test('adds a new habit with name and color', () => {
  const { result } = renderHook(() => useHabits())
  act(() => { result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  expect(result.current.habits).toHaveLength(1)
  expect(result.current.habits[0]).toMatchObject({ name: 'Corsa', color: '#ef4444' })
})

test('throws when name is empty', () => {
  const { result } = renderHook(() => useHabits())
  expect(() => act(() => { result.current.addHabit({ name: '', color: '#ef4444' }) })).toThrow()
})

test('throws when color is missing', () => {
  const { result } = renderHook(() => useHabits())
  expect(() => act(() => { result.current.addHabit({ name: 'Corsa', color: '' }) })).toThrow()
})

test('new habit has no completions history', () => {
  const { result } = renderHook(() => useHabits())
  act(() => { result.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })
  const id = result.current.habits[0].id
  const stored = JSON.parse(localStorage.getItem('completions')) ?? {}
  expect(stored[id]).toBeUndefined()
})

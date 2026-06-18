import { renderHook, act } from '@testing-library/react'
import { useHabits } from '../../hooks/useHabits'

beforeEach(() => localStorage.clear())

test('habits are read from localStorage on mount', () => {
  const { result: r1 } = renderHook(() => useHabits())
  act(() => { r1.current.addHabit({ name: 'Corsa', color: '#ef4444' }) })

  // simulate remount
  const { result: r2 } = renderHook(() => useHabits())
  expect(r2.current.habits).toHaveLength(1)
  expect(r2.current.habits[0].name).toBe('Corsa')
})

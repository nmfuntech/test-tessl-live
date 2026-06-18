import { renderHook, act } from '@testing-library/react'
import { useCompletions } from '../../hooks/useCompletions'

beforeEach(() => localStorage.clear())

test('completions survive page reload', () => {
  const { result: r1 } = renderHook(() => useCompletions())
  act(() => { r1.current.toggle('h1') })

  const { result: r2 } = renderHook(() => useCompletions())
  expect(r2.current.isCompletedToday('h1')).toBe(true)
})

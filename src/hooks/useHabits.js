// GENERATED FROM SPEC: specs/habit-management.spec.md
import { useState, useEffect } from 'react'

const STORAGE_KEY = 'habits'

function loadHabits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

export function useHabits() {
  const [habits, setHabits] = useState(loadHabits)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
  }, [habits])

  function addHabit({ name, color }) {
    const trimmed = name.trim()
    if (!trimmed || !color) throw new Error('name and color are required')
    const habit = { id: crypto.randomUUID(), name: trimmed, color }
    setHabits(prev => [...prev, habit])
    return habit
  }

  function updateHabit(id, { name, color }) {
    const trimmed = name?.trim()
    if (trimmed !== undefined && !trimmed) throw new Error('name cannot be empty')
    setHabits(prev =>
      prev.map(h =>
        h.id === id
          ? { ...h, ...(trimmed ? { name: trimmed } : {}), ...(color ? { color } : {}) }
          : h
      )
    )
  }

  function deleteHabit(id) {
    setHabits(prev => prev.filter(h => h.id !== id))
  }

  return { habits, addHabit, updateHabit, deleteHabit }
}

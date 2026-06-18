// GENERATED FROM SPEC: specs/completion-tracking.spec.md
import { useState, useEffect } from 'react'
import { localDateStr } from '../utils/dateUtils'

const STORAGE_KEY = 'completions'

function today() {
  return localDateStr()
}

function loadCompletions() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

export function useCompletions() {
  const [completions, setCompletions] = useState(loadCompletions)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completions))
  }, [completions])

  function toggle(habitId) {
    const date = today()
    setCompletions(prev => {
      const dates = prev[habitId] ?? []
      const updated = dates.includes(date)
        ? dates.filter(d => d !== date)
        : [...dates, date]
      return { ...prev, [habitId]: updated }
    })
  }

  function isCompletedToday(habitId) {
    return (completions[habitId] ?? []).includes(today())
  }

  function getStreak(habitId) {
    const dates = new Set(completions[habitId] ?? [])
    const todayStr = today()
    if (!dates.has(todayStr)) return 0
    let streak = 0
    const cursor = new Date(todayStr)
    while (dates.has(cursor.toISOString().slice(0, 10))) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    }
    return streak
  }

  function getCompletionDates(habitId) {
    return completions[habitId] ?? []
  }

  function deleteHabitCompletions(habitId) {
    setCompletions(prev => {
      const next = { ...prev }
      delete next[habitId]
      return next
    })
  }

  return { toggle, isCompletedToday, getStreak, getCompletionDates, deleteHabitCompletions }
}

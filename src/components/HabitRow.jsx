// GENERATED FROM SPEC: specs/completion-tracking.spec.md
import { useState } from 'react'
import { HistoryGrid } from './HistoryGrid'
import { HabitForm } from './HabitForm'

export function HabitRow({ habit, isCompletedToday, streak, completionDates, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [showHistory, setShowHistory] = useState(false)

  function handleUpdate(data) {
    onUpdate(habit.id, data)
    setEditing(false)
  }

  if (editing) {
    return (
      <div style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 10, marginBottom: 12 }}>
        <HabitForm initial={habit} onSubmit={handleUpdate} onCancel={() => setEditing(false)} />
      </div>
    )
  }

  return (
    <div style={{ padding: 16, border: '1px solid #e5e7eb', borderRadius: 10, marginBottom: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 16, height: 16, borderRadius: '50%', background: habit.color, flexShrink: 0 }} />
        <span style={{ fontWeight: 600, flex: 1 }}>{habit.name}</span>
        <span style={{ fontSize: 13, color: '#6b7280' }}>🔥 {streak}</span>
        <button
          aria-label={isCompletedToday ? 'De-spunta oggi' : 'Completa oggi'}
          onClick={() => onToggle(habit.id)}
          style={{
            width: 32, height: 32, borderRadius: '50%', border: '2px solid',
            borderColor: habit.color,
            background: isCompletedToday ? habit.color : 'transparent',
            cursor: 'pointer',
            fontSize: 16,
            color: isCompletedToday ? '#fff' : habit.color,
          }}
        >
          {isCompletedToday ? '✓' : '○'}
        </button>
        <button onClick={() => setEditing(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }} aria-label="Modifica">✏️</button>
        <button onClick={() => onDelete(habit.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }} aria-label="Elimina">🗑️</button>
        <button
          onClick={() => setShowHistory(h => !h)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: '#6b7280' }}
        >
          {showHistory ? '▲' : '▼'} storico
        </button>
      </div>
      {showHistory && (
        <div style={{ marginTop: 12 }}>
          <HistoryGrid color={habit.color} completionDates={completionDates} />
        </div>
      )}
    </div>
  )
}

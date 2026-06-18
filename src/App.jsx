import { useState } from 'react'
import { useHabits } from './hooks/useHabits'
import { useCompletions } from './hooks/useCompletions'
import { HabitForm } from './components/HabitForm'
import { HabitList } from './components/HabitList'

export default function App() {
  const { habits, addHabit, updateHabit, deleteHabit } = useHabits()
  const { toggle, isCompletedToday, getStreak, getCompletionDates, deleteHabitCompletions } = useCompletions()
  const [showForm, setShowForm] = useState(false)

  function handleAdd(data) {
    addHabit(data)
    setShowForm(false)
  }

  function handleDelete(id) {
    deleteHabit(id)
    deleteHabitCompletions(id)
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '32px 16px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Habits</h1>
        <button
          onClick={() => setShowForm(f => !f)}
          style={{ padding: '8px 16px', borderRadius: 8, background: '#3b82f6', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 600 }}
        >
          {showForm ? 'Cancel' : '+ New'}
        </button>
      </div>

      {showForm && (
        <div style={{ padding: 16, background: '#f9fafb', borderRadius: 10, marginBottom: 24, border: '1px solid #e5e7eb' }}>
          <HabitForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <HabitList
        habits={habits}
        isCompletedToday={isCompletedToday}
        getStreak={getStreak}
        getCompletionDates={getCompletionDates}
        onToggle={toggle}
        onUpdate={updateHabit}
        onDelete={handleDelete}
      />
    </div>
  )
}

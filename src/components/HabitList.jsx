// GENERATED FROM SPEC: specs/habit-management.spec.md
import { HabitRow } from './HabitRow'

export function HabitList({ habits, isCompletedToday, getStreak, getCompletionDates, onToggle, onUpdate, onDelete }) {
  if (habits.length === 0) {
    return <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: 32 }}>Nessun habit ancora. Aggiungine uno!</p>
  }

  return (
    <div>
      {habits.map(habit => (
        <HabitRow
          key={habit.id}
          habit={habit}
          isCompletedToday={isCompletedToday(habit.id)}
          streak={getStreak(habit.id)}
          completionDates={getCompletionDates(habit.id)}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

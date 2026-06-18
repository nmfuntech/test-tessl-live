// GENERATED FROM SPEC: specs/history-grid.spec.md
import { localDateStr } from '../utils/dateUtils'

const DAYS = 364
const COLS = Math.ceil(DAYS / 7)

function buildGrid() {
  const today = new Date()
  const days = []
  for (let i = DAYS - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i)
    days.push(localDateStr(d))
  }
  const firstDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (DAYS - 1))
  const pad = firstDay.getDay()
  return { days, pad }
}

export function HistoryGrid({ color, completionDates }) {
  const completed = new Set(completionDates)
  const { days, pad } = buildGrid()
  const todayStr = localDateStr()

  return (
    <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${COLS}, 12px)`,
          gridTemplateRows: 'repeat(7, 12px)',
          gap: 2,
          gridAutoFlow: 'column',
        }}
      >
        {Array.from({ length: pad }).map((_, i) => (
          <div key={`pad-${i}`} />
        ))}
        {days.map(date => {
          const done = completed.has(date)
          const isToday = date === todayStr
          return (
            <div
              key={date}
              title={`${date} — ${done ? 'completed' : 'not completed'}`}
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                background: done ? color : '#e5e7eb',
                outline: isToday ? '2px solid #374151' : 'none',
                outlineOffset: 1,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

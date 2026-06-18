// GENERATED FROM SPEC: specs/habit-management.spec.md
import { useState } from 'react'

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899']

export function HabitForm({ initial = {}, onSubmit, onCancel }) {
  const [name, setName] = useState(initial.name ?? '')
  const [color, setColor] = useState(initial.color ?? '')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) { setError('Il nome è obbligatorio'); return }
    if (!color) { setError('Scegli un colore'); return }
    setError('')
    onSubmit({ name: name.trim(), color })
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <input
        aria-label="Nome habit"
        placeholder="Nome habit"
        value={name}
        onChange={e => setName(e.target.value)}
        style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #ccc', fontSize: 14 }}
      />
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {COLORS.map(c => (
          <button
            key={c}
            type="button"
            aria-label={`colore ${c}`}
            onClick={() => setColor(c)}
            style={{
              width: 28, height: 28, borderRadius: '50%', background: c,
              border: color === c ? '3px solid #000' : '2px solid transparent',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
      {error && <span role="alert" style={{ color: '#ef4444', fontSize: 13 }}>{error}</span>}
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          type="submit"
          style={{ padding: '8px 16px', borderRadius: 6, background: '#3b82f6', color: '#fff', border: 'none', cursor: 'pointer' }}
        >
          Salva
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #ccc', cursor: 'pointer' }}
          >
            Annulla
          </button>
        )}
      </div>
    </form>
  )
}

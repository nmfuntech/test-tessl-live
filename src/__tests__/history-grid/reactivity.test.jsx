import { render, screen, fireEvent } from '@testing-library/react'
import { useState } from 'react'
import { HistoryGrid } from '../../components/HistoryGrid'
import { localDateStr } from '../../utils/dateUtils'

const TODAY = localDateStr()
const COLOR = '#3b82f6'

function Wrapper() {
  const [dates, setDates] = useState([])
  function toggle() {
    setDates(d => d.includes(TODAY) ? d.filter(x => x !== TODAY) : [...d, TODAY])
  }
  return (
    <>
      <button onClick={toggle}>toggle</button>
      <HistoryGrid color={COLOR} completionDates={dates} />
    </>
  )
}

test('toggling updates the grid cell immediately', () => {
  render(<Wrapper />)
  const todayCell = () =>
    [...document.querySelectorAll('[title]')].find(el => el.getAttribute('title').startsWith(TODAY))

  expect(todayCell().style.background).toBe('rgb(229, 231, 235)')
  fireEvent.click(screen.getByText('toggle'))
  expect(todayCell().style.background).toBe('rgb(59, 130, 246)')
})

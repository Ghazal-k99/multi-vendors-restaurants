import React from 'react'
import { Row, Col, Dropdown } from 'react-bootstrap'
import './style.css'

export function AppTimePicker({ selectedTime, onChange, placeholder = "Select Time", unavailableTimes = [] }) {
  const availableTimes = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
    "20:00", "20:30", "21:00", "21:30", "22:00", "22:30", "23:00", "23:30",
  ]

  const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <div
      ref={ref}
      onClick={(e) => {
        e.preventDefault()
        onClick(e)
      }}
      className="reserve-form-input shadow-sm form-control dropdown-toggle time-picker-toggle px-4"
    >
      {selectedTime || placeholder}
    </div>
  ))

  const timeRows = []
  const timesPerRow = 8
  for (let i = 0; i < availableTimes.length; i += timesPerRow) {
    timeRows.push(availableTimes.slice(i, i + timesPerRow))
  }

  return (
    <Dropdown>
      <Dropdown.Toggle as={CustomToggle} id=" time-picker-dropdown" />
      <Dropdown.Menu className="time-picker-menu">
        {timeRows.map((row, rowIndex) => (
          <Row key={rowIndex} className="mb-2 gx-1">
            {row.map((time) => (
              <Col key={time} xs={3} className="p-0">
                <button
                  type="button"
                  className={`btn btn-sm w-100 ${selectedTime === time ? 'btn-danger' : 'btn-light'}`}
                  onClick={() => onChange(time)}
                  style={{ opacity: unavailableTimes.includes(time) ? 0.6 : 1 }}
                >
                  {time}
                </button>
              </Col>
            ))}
          </Row>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  )
}
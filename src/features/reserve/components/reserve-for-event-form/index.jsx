import React, { useState, useEffect } from 'react'
import { Row, Col, Form, Button, Dropdown } from 'react-bootstrap'
import { AppDatePicker } from '../../../../shared/components/date-picker'
import { StartEndHoursPicker } from '../../../../shared/components/start-end-hours-picker'
import { createReservation } from '../../services/api.js'
import { useRestaurantStore } from '../../../restaurant-home/store/restaurant.js'
import { getEventTypes } from '../../services/api.js'
import './style.css'

export function ReserveForEventForm({ checkAuth }) {
  const [notes, setNotes] = useState('')
  const [selectedDate, setSelectedDate] = useState(null)
  const [fromTime, setFromTime] = useState('00:00')
  const [toTime, setToTime] = useState('00:00')
  const [selectedEvent, setSelectedEvent] = useState('Select Event')
  const [selectedDecoration, setSelectedDecoration] = useState('Select Decoration')
  const [guests, setGuests] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [eventTypes, setEventTypes] = useState([])

  const { currentRestaurant } = useRestaurantStore()

  useEffect(() => {
    getEventTypes().then(types => {
      setEventTypes(types)
    })
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!selectedDate) {
      alert('Booking date is required')
      return
    }
    if (selectedEvent === 'Select Event') {
      alert('Event type is required')
      return
    }

    const selectedEventObj = eventTypes.find(e => e.name === selectedEvent)

    const finalData = {
      restaurant_admin_id: currentRestaurant?.id,
      type: 4,
      event_type_id: selectedEventObj?.id,
      date: selectedDate.toISOString().split('T')[0],
      from: fromTime,
      to: toTime,
      decoration: selectedDecoration,
      guests: parseInt(guests).toString(),
      notes: notes || null
    }

    const submitReservation = async () => {
      setIsLoading(true)
      try {
        await createReservation(finalData)
        alert('Reservation created successfully!')
        setNotes('')
        setSelectedDate(null)
        setFromTime('00:00')
        setToTime('00:00')
        setSelectedEvent('Select Event')
        setSelectedDecoration('Select Decoration')
        setGuests('')
      } catch (error) {
        alert(error.message || 'Unknown error')
      } finally {
        setIsLoading(false)
      }
    }

    const canProceed = checkAuth ? checkAuth(submitReservation) : true
    if (!canProceed) return
    await submitReservation()
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Row>
        <Col md={6}>
          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column xs={5} className="reserve-form-label">Booking date</Form.Label>
            <Col xs={7}>
              <AppDatePicker
                selected={selectedDate}
                onChange={date => setSelectedDate(date)}
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column xs={5} className="reserve-form-label">Booking Time</Form.Label>
            <Col xs={7}>
              <StartEndHoursPicker
                fromTime={fromTime}
                toTime={toTime}
                onFromTimeChange={setFromTime}
                onToTimeChange={setToTime}
              />
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column xs={5} className="reserve-form-label">Select Event</Form.Label>
            <Col xs={7}>
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" id="dropdown-event" className="reserve-form-input shadow-sm px-4">
                  {selectedEvent}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {eventTypes.length === 0 && <Dropdown.Item disabled>Loading...</Dropdown.Item>}
                  {eventTypes.map(event => (
                    <Dropdown.Item key={event.id} onClick={() => setSelectedEvent(event.name)}>
                      {event.name}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column xs={5} className="reserve-form-label">Decoration</Form.Label>
            <Col xs={7}>
              <Dropdown>
                <Dropdown.Toggle variant="outline-secondary" id="dropdown-decoration" className="reserve-form-input shadow-sm px-4">
                  {selectedDecoration}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setSelectedDecoration('Wedding décor')}>Wedding décor</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSelectedDecoration('Birthday décor')}>Birthday décor</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSelectedDecoration('Graduation décor')}>Graduation décor</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSelectedDecoration('Galaxy décor')}>Galaxy décor</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSelectedDecoration('Old Europe décor')}>Old Europe décor</Dropdown.Item>
                  <Dropdown.Item onClick={() => setSelectedDecoration('Others')}>Others</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Col>
          </Form.Group>

          <Form.Group as={Row} className="mb-3 align-items-center">
            <Form.Label column xs={5} className="reserve-form-label">Guests</Form.Label>
            <Col xs={7}>
              <Form.Control
                type="number"
                min="1"
                placeholder="Enter number"
                className="reserve-form-input grey-input shadow-sm px-4"
                value={guests}
                onChange={e => setGuests(e.target.value)}
              />
            </Col>
          </Form.Group>
        </Col>
        
        <Col md={6}>
          <Form.Label className="reserve-form-label">Notes</Form.Label>
          <Form.Control
            as="textarea"
            rows={6}
            placeholder="Enter your notes, important details or special request"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            className="notes-input grey-input shadow-sm px-3 py-3"
          />
        </Col>
      </Row>

      <div className="d-flex justify-content-center mt-5">
        <Button
          type="submit"
          variant="secondary"
          className="py-2 px-5 fw-bold"
          style={{ backgroundColor: '#a9a9a9', borderColor: '#a9a9a9' }}
          disabled={isLoading}
        >
          {isLoading ? 'Reserving...' : 'Reserve Now'}
        </Button>
      </div>
    </Form>
  )
}

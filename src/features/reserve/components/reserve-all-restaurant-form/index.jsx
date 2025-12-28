import React, { useState } from 'react'
import { Row, Col, Form, Button } from 'react-bootstrap'
import { AppDatePicker } from '../../../../shared/components/date-picker'
import { StartEndHoursPicker } from '../../../../shared/components/start-end-hours-picker'
import { createReservation } from '../../services/api.js'
import { reserveAllRestaurantSchema } from './config.js'
import { useRestaurantStore } from '../../../restaurant-home/store/restaurant.js';
import './style.css'

export function ReserveAllRestaurantForm({ checkAuth }) {
  const [notes, setNotes] = useState('')
  const [selectedDate, setSelectedDate] = useState(null)
  const [fromTime, setFromTime] = useState('00:00')
  const [toTime, setToTime] = useState('00:00')
  const [guests, setGuests] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { currentRestaurant } = useRestaurantStore(); 

    const handleSubmit = async (e) => {
        e.preventDefault()

        const reservationData = {
            date: selectedDate,
            from: fromTime,
            to: toTime,
            guests: parseInt(guests) || 0,
            notes: notes
        }

        try {
            await reserveAllRestaurantSchema.validate(reservationData, { abortEarly: false })
        } catch (validationError) {
            console.error('Validation failed:', validationError)
            const errMsg = validationError.errors ? validationError.errors.join('\n') : validationError.message
            alert(`Error: ${errMsg}`)
            return
        }

        const finalData = {
            restaurant_admin_id: currentRestaurant?.id,
            type: 3,
            date: selectedDate.toISOString().split('T')[0],
            from: fromTime,
            to: toTime,
            guests: parseInt(guests).toString(),
            notes: notes || null
        }

        const submitReservation = async () => {
            setIsLoading(true)
            try {
                const result = await createReservation(finalData)
                alert('Reservation created successfully!')
                console.log('Reservation saved:', result)
                setNotes('')
                setSelectedDate(null)
                setFromTime('00:00')
                setToTime('00:00')
                setGuests('')
            } catch (error) {
                console.error('Error details:', error)
                let errorMessage = 'Unknown error occurred'
                if (error.response?.data?.message?.includes('SMTP')) {
                    alert('Reservation created successfully!')
                    setNotes('')
                    setSelectedDate(null)
                    setFromTime('00:00')
                    setToTime('00:00')
                    setGuests('')
                    return
                } else if (error.name === 'ValidationError') {
                    errorMessage = error.errors.join('\n')
                } else {
                    errorMessage = error.response?.data?.message || error.message || 'Unknown error occurred'
                }
                alert(`Error: ${errorMessage}`)
            } finally {
                setIsLoading(false)
            }
        }

        const canProceed = checkAuth ? checkAuth(submitReservation) : true
        if (!canProceed) return
        await submitReservation()
    }

  return (
    <div>
        <Form onSubmit={handleSubmit}>
            <Row className=''>      
                <Col md={6}>
                <Form.Group as={Row} className="mb-3 align-items-center">
                <Form.Label column xs={5} className="reserve-form-label">
                    Booking date
                </Form.Label>
                <Col xs={7}>
                    <AppDatePicker
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    />
                </Col>
                </Form.Group>
                <Form.Group as={Row} className="mb-3 align-items-center">
                    <Form.Label column xs={5} className="reserve-form-label">
                        Booking Time
                    </Form.Label>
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
                        <Form.Label column xs={5} className="reserve-form-label">
                            Guests
                        </Form.Label>
                        <Col xs={7}>
                            <Form.Control 
                                type="number" 
                                placeholder="Enter number" 
                                min="1" 
                                className='reserve-form-input grey-input shadow-sm px-4'
                                value={guests}
                                onChange={(e) => setGuests(e.target.value)}
                            />
                        </Col>
                    </Form.Group>
                </Col>
        
                {/* عمود الملاحظات */}
                <Col md={6}>
                    <Form.Label className="reserve-form-label">Notes</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={6}
                        placeholder="Enter your notes, important details or special request"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className='notes-input grey-input shadow-sm px-3 py-3'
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



    </div>
  )
}


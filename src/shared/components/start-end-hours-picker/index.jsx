import React from 'react'
import { Row, Col, Form } from 'react-bootstrap'
import './style.css'

export function StartEndHoursPicker({ 
  fromTime = "10:00", 
  toTime = "16:00", 
  onFromTimeChange, 
  onToTimeChange, 
  
}) {
  return (
   
    <Row>
      <Col xs={6} sm={4} className="from-to d-flex align-items-center ">
        <Form.Label className="from-to-label me-2 mb-0">
          From
        </Form.Label>
        <Form.Control 
          type="text" 
          value={fromTime}
          onChange={(e) => onFromTimeChange && onFromTimeChange(e.target.value)}
          placeholder="HH:MM"
          pattern="[0-9]{2}:[0-9]{2}"
          className='reserve-form-input shadow-sm hour-input px-1'
        />
      </Col>

      <Col xs={6} sm={4} className="from-to d-flex align-items-center">
        <Form.Label className="from-to-label me-2 mb-0">
          To
        </Form.Label>
        <Form.Control 
          type="text" 
          value={toTime}
          onChange={(e) => onToTimeChange && onToTimeChange(e.target.value)}
          placeholder="HH:MM"
          pattern="[0-9]{2}:[0-9]{2}"
          className='reserve-form-input shadow-sm hour-input px-1'
        />
      </Col>
   </Row>
  )
}



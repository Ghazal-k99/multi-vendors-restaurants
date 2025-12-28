import React from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import './style.css'

export function ContactusForm() {
    const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form submitted successfully!');
  };
  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <Form.Group className="mb-3" controlId="formName">
        <Form.Control type="text" placeholder="Name *" required />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formEmail">
        <Form.Control type="email" placeholder="Email" />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formPhoneNumber">
        <Form.Control type="tel" placeholder="Phone number *" required />
      </Form.Group>

      <Form.Group className="mb-4" controlId="formHowFoundUs">
        <Form.Select aria-label="How did you find us?">
          <option>How did you find us?</option>
          <option value="1">Google search</option>
          <option value="2">social media</option>
          <option value="3">freand</option>
        </Form.Select>
      </Form.Group>

      <Button variant="danger" type="submit" className="send-btn w-100 p-2 fs-5">
        SEND
      </Button>
    </Form>
  )
}



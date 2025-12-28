import React, { useState } from 'react';
import { Form, Row, Col, Button, Stack } from 'react-bootstrap';
import './style.css'
import { useNavigate } from 'react-router-dom';

export function PaymentDetails() {
   const navigate = useNavigate();
    const [paymentData, setPaymentData] = useState({
        cardholderName: '',
        cardNumber: '',
        expirationDate: '',
        cvv: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPaymentData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Payment request submitted:", paymentData);
        alert("Payment request submitted successfully!");
    };

    return (
        <Stack gap={5}>
        <Stack className="payment-details-container shadow-sm" >
          
            <h3 className="payment-details-title text-center mb-4 ">Payment Details</h3>

            <Form onSubmit={handleSubmit}>
                
                <Form.Group className="mb-4" controlId="formCardholderName">
                    <Form.Label className="payment-details-form-label">Cardholder Name</Form.Label>
                    <Form.Control 
                        type="text" 
                        name="cardholderName"
                        placeholder="Enter Cardholder name"
                        value={paymentData.cardholderName}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formCardNumber">
                    <Form.Label className="payment-details-form-label">Card Number</Form.Label>
                    <Form.Control 
                        type="text" 
                        name="cardNumber"
                        placeholder="0000-0000-0000-0000"
                        value={paymentData.cardNumber}
                        onChange={handleChange}
                        maxLength={19} 
                        required
                    />
                </Form.Group>

                <Row className="mb-5">
                    <Col>
                        <Form.Group controlId="formExpirationDate">
                            <Form.Label className="payment-details-form-label">Expiration Date</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="expirationDate"
                                placeholder="MM/YYYY"
                                value={paymentData.expirationDate}
                                onChange={handleChange}
                                maxLength={7}
                                required
                            />
                        </Form.Group>
                    </Col>
                    <Col>
                        <Form.Group controlId="formCVV">
                            <Form.Label className="payment-details-form-label">CVV</Form.Label>
                            <Form.Control 
                                type="text" 
                                name="cvv"
                                placeholder="123"
                                value={paymentData.cvv}
                                onChange={handleChange}
                                maxLength={4}
                                required
                            />
                        </Form.Group>
                    </Col>
                </Row>
            
                
              
            </Form>
        </Stack>
                <div className="d-flex justify-content-center">
                    <Button 
                        type="submit" 
                        variant="danger" 
                        className=" fw-bold py-2 px-5"
                        onClick={() => navigate('./placeorder')}
                        style={{ backgroundColor: 'red', borderColor: 'red' }}
                    >
                        Place order
                    </Button>
                </div>
        </Stack>
    );
}



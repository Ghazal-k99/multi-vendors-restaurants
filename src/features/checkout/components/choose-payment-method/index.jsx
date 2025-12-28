import React, { useState } from 'react';
import { Card, Form, Stack } from 'react-bootstrap';
import './style.css';

export function PaymentMethod() {
    const [selectedMethod, setSelectedMethod] = useState('credit_card');

    const paymentOptions = [
        { id: 'paypal', label: 'PayPal' },
        { id: 'credit_card', label: 'Credit Card' },
        { id: 'google_pay', label: 'Google Pay' },
    ];

    const handleChange = (event) => {
        setSelectedMethod(event.target.id);
    };

    return (
        <Stack className="choose-payment-method-container shadow-sm " >
            <h3 className="choose-payment-method-title mb-4 text-center">
                Choose Payment Method
            </h3>

            <Form>
                {paymentOptions.map((option) => (
                    <div key={option.id} className="mb-4">
                        <Form.Check 
                            type="radio"
                            id={option.id}
                            label={option.label}
                            name="paymentMethod"
                            checked={selectedMethod === option.id}
                            onChange={handleChange}
                            className='choose-payment-method-radio custom-radio-red'
                        />
                    </div>
                ))}
            </Form>
        </Stack>
        
    );
}

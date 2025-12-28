import React from 'react';
import { Button, Stack, Row, Col } from 'react-bootstrap';
import './style.css';
import { useNavigate } from 'react-router-dom';

export function YourOrderIsReady() {
    const navigate = useNavigate()
    const summaryData = {
        orderCode: '55110022336644 - 55998811',
        totalPrice: '540$',
        name: 'Customer name',
        phone: '+44 526 584 5364',
        deliveryAddress: 'Lorem Ipsum has been the industry\'s standard dummy',
    };

    return (
        <Stack className="your-order-is-ready-container text-center justify-content-center align-items-center mx-auto py-5" >
            <h3 className="your-order-is-ready-title mb-4">
                Your Order is Ready
            </h3>

            <div className="text-start mb-4">
                <h6 className="order-summary-title mb-3">Order Summary</h6>
                <Stack gap={2} className="">
                    <Row>
                        <Col xs={4} className="summary-title">Order Code</Col>
                        <Col xs={8} className="summary-details">{summaryData.orderCode}</Col>
                        <hr />
                    </Row>
                    
                    <Row>
                        <Col xs={4} className="summary-title">Total Price</Col>
                        <Col xs={8} className="summary-details summary-total-price">{summaryData.totalPrice}</Col>
                        <hr />
                    </Row>
                    
        
                    <Row>
                        <Col xs={4} className="summary-title">Name</Col>
                        <Col xs={8} className="summary-details">{summaryData.name}</Col>
                        <hr />
                    </Row>

              
                    <Row>
                        <Col xs={4} className="summary-title">Phone</Col>
                        <Col xs={8} className="summary-details">{summaryData.phone}</Col>
                        <hr />
                    </Row>

                    
                    <Row>
                        <Col xs={4} className="summary-title">Delivery address</Col>
                        <Col xs={8} className="summary-details">{summaryData.deliveryAddress}</Col>
                        <hr />
                    </Row>
                    
                </Stack>
            </div>
            <Button 
                variant="danger" 
                className="your-order-is-ready-confirm-btn  fw-bold py-2"
                
                onClick={() =>navigate('./confirm')}
            >
                Confirm
            </Button>
        </Stack>
    );
}


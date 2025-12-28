import React from 'react'
import { PaymentDetails } from '../components/payment-details'
import { Col, Row, Container } from 'react-bootstrap'
import { OrderSummaryCard } from '../../cart/components/order-summary-card'
import { PaymentMethod } from '../components/choose-payment-method'
import { Confirm } from '../components/confirm'

export default function CheckoutPage() {
  return (
    <Container>
        <Row className='justify-content-center align-items-start'>
            <Col md={4} className='d-flex justify-content-center flex-column gap-3 order-1 order-md-2' >
                <OrderSummaryCard showConfirmButton={false} />
                <PaymentMethod />
            </Col>
            <Col md={8} className='d-flex justify-content-center order-2 order-md-1' >
                <PaymentDetails />
            </Col>    
        </Row> 
    </Container>
  )
}



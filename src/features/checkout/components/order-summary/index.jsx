import React from 'react'
import { Card, Button, Stack, Row, Col } from 'react-bootstrap'

export function OrderSummary({ showConfirmButton = true }) {
  const summaryData = {
    orderCode: '55110022336644 - 55998811',
    totalPrice: '540$',
    name: 'Customer name',
    phone: '+44 526 584 5364',
    deliveryAddress: "Lorem Ipsum has been the industry's standard dummy",
  }

  return (
    <Card className="shadow-sm p-4 border-0 text-center" style={{ maxWidth: '400px', margin: '30px auto' }}>
      <Card.Title as="h4" className="mb-4 fw-bold text-dark">
        Your Order is Ready
      </Card.Title>

      <div className="text-start mb-4">
        <h6 className="fw-bold mb-3" style={{ color: 'red' }}>
          Order Summary
        </h6>

        <Stack gap={2} className="text-secondary">
          <Row>
            <Col xs={4}>Order Code</Col>
            <Col xs={8} className="fw-bold text-dark">{summaryData.orderCode}</Col>
          </Row>

          <Row>
            <Col xs={4}>Total Price</Col>
            <Col xs={8} className="fw-bold" style={{ color: 'red' }}>
              {summaryData.totalPrice}
            </Col>
          </Row>

          <Row>
            <Col xs={4}>Name</Col>
            <Col xs={8}>{summaryData.name}</Col>
          </Row>

          <Row>
            <Col xs={4}>Phone</Col>
            <Col xs={8}>{summaryData.phone}</Col>
          </Row>

          <Row>
            <Col xs={4}>Delivery address</Col>
            <Col xs={8}>{summaryData.deliveryAddress}</Col>
          </Row>
        </Stack>
      </div>

      {showConfirmButton && (
        <Button
          variant="danger"
          className="w-100 fw-bold py-2"
          style={{ backgroundColor: 'red', borderColor: 'red' }}
          onClick={() => alert('Order Confirmed!')}
        >
          Confirm
        </Button>
      )}
    </Card>
  )
}

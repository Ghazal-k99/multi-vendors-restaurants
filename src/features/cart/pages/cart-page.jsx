import React, { useEffect } from 'react'
import { Col, Row, Stack } from 'react-bootstrap'

import { CartItem } from '../components/cart-item'
import { OrderSummaryCard } from '../components/order-summary-card'
import { WeAcceptCard } from '../components/we-accept-card'
import { CartItemSkeleton } from '../components/cart-item-skeleton'

import { useCartStore } from '../store/cart.js'

export default function CartPage() {
  const {
    cartItems,
    isLoading,
    fetchCart
  } = useCartStore()

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  return (
    <div className="container">
      <Row className="py-5">
        <Col md={8}>
          <Stack gap={5} className="container">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <CartItemSkeleton key={index} />
              ))
            ) : cartItems.length === 0 ? (
              <p className="text-center">The Cart Is Empty</p>
            ) : (
              cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))
            )}
          </Stack>
        </Col>

        <Col md={4}>
          <Stack gap={5} className="container">
            <OrderSummaryCard />
            <WeAcceptCard />
          </Stack>
        </Col>
      </Row>
    </div>
  )
}

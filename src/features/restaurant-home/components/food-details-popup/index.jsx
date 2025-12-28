import React, { useEffect, useState } from 'react'
import { Modal, Button, Row, Col, Form, Image } from 'react-bootstrap'
import ShrimpPastaImage from '../../../../assets/images/food-img.png'
import { useCartStore } from '../../../cart/store/cart.js'
import './style.css'

export function FoodDetailsPopup({ show, handleClose, product }) {
  const [quantity, setQuantity] = useState(1)
  const [note, setNote] = useState('')

  const {
    addToCart,
    updateCart,
    getCartItemByProductId
  } = useCartStore()

  const cartItem = product
    ? getCartItemByProductId(product.id)
    : null

  useEffect(() => {
    if (cartItem) {
      setQuantity(cartItem.quantity)
      setNote(cartItem.note || '')
    } else {
      setQuantity(1)
      setNote('')
    }
  }, [cartItem, show])

  if (!product) return null

  const handleQuantityChange = delta => {
    setQuantity(prev => Math.max(1, prev + delta))
  }

  const handleSubmit = () => {
    if (cartItem) {
      updateCart(cartItem.id, quantity)
    } else {
      addToCart(product.id, quantity)
    }
    handleClose()
  }

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <div style={{ padding: '20px' }}>
        <Row>
          <Col md={6} className="d-flex justify-content-center align-items-center">
            <Image
              src={product.image || ShrimpPastaImage}
              alt={product.name}
              fluid
              className="popup-details-food-img"
            />
          </Col>

          <Col md={6} className="p-4">
            <h2 className="popup-details-food-title mb-0">{product.name}</h2>
            <p className="popup-details-food-price mb-3">
              {product.price} $
            </p>

            <p className="popup-details-food-description text-muted small">
              {product.description}
            </p>

            <div className="mb-4">
              <label className="d-block mb-1">Special Request</label>
              <Form.Control
                as="textarea"
                rows={2}
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Any allergy or note"
              />
            </div>

            <div className="d-flex align-items-center">
              <Button
                variant="danger"
                className="me-3 px-4 py-2"
                onClick={handleSubmit}
              >
                {cartItem ? 'UPDATE CART' : 'ADD TO CART'}
              </Button>

              <span className="fw-bold me-2">
                {product.price * quantity} $
              </span>

              <div className="d-flex border rounded ms-auto">
                <Button
                  variant="light"
                  onClick={() => handleQuantityChange(-1)}
                >
                  -
                </Button>
                <span className="p-2 border-start border-end">
                  {quantity}
                </span>
                <Button
                  variant="light"
                  onClick={() => handleQuantityChange(1)}
                >
                  +
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Modal>
  )
}

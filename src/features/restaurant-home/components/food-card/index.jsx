import React, { useState } from 'react'
import { Stack, Button } from 'react-bootstrap'
import { toast } from 'react-toastify'
import addToCartIcon from '../../../../assets/svg/add-to-cart-icon.svg'
import foodImg from '../../../../assets/images/food-img.png'
import { FoodDetailsPopup } from '../food-details-popup'
import { useCartStore } from '../../../cart/store/cart.js'
import './style.css'

export function FoodCard({ product }) {
  const [showPopup, setShowPopup] = useState(false)
  const addToCart = useCartStore(state => state.addToCart)
  
  if (!product) return null

  const truncateDescription = text =>
    text.length <= 90 ? text : text.substring(0, 90) + '...'

  const handleAddToCart = async e => {
    e.stopPropagation()
    addToCart(product.id, 1)
  }

  return (
    <>
      <Stack
        direction="horizontal"
        className="card-container"
        onClick={() => setShowPopup(true)}
        style={{ cursor: 'pointer' }}
      >
        <Stack direction="vertical" className="food-details justify-content-between">
          <h3 className="food-title">{product.name}</h3>
          <p className="food-description">
            {truncateDescription(product.description)}
          </p>

          <Stack direction="horizontal" className="justify-content-between">
            <p className="food-price">{product.price} $</p>
            <Button
              className="add-to-cart-btn"
              variant="link"
              onClick={handleAddToCart}
            >
              <img src={addToCartIcon} alt="cart" width="30" />
            </Button>
          </Stack>
        </Stack>

        <img
          src={product.image || foodImg}
          alt={product.name}
          className="product-img"
        />
      </Stack>

      <FoodDetailsPopup
        show={showPopup}
        handleClose={() => setShowPopup(false)}
        product={product}
      />
    </>
  )
}

import React, { useState } from 'react'
import { Stack, Button } from 'react-bootstrap'
import { toast } from 'react-toastify'
import addToCart from '../../../../assets/svg/add-to-cart-icon.svg'
import { FoodDetailsPopup } from '../food-details-popup'
import { cartService } from '../../../cart/services/api.js'
import './style.css'

export function FoodListItem({ product }) {
  const [showPopup, setShowPopup] = useState(false)

  if (!product) return null

  const handleItemClick = () => {
    setShowPopup(true)
  }

  const handleClosePopup = () => {
    setShowPopup(false)
  }

  const handleAddToCart = async (e) => {
    e.stopPropagation()
    try {
      await cartService.addToCart({
        product_id: product.id,
        quantity: 1
      })
      toast.success('Product added to cart successfully!')
    } catch (error) {
      console.error('Error adding to cart:', error)
    }
  }

  return (
    <>
        <Stack direction='horizontal' className='food-list-item-container justify-content-between align-items-center' onClick={handleItemClick} style={{cursor: 'pointer'}}>
           <Stack>
                <h3 className='food-list-item-title'>{product.name}</h3>
                <p className='food-list-item-description'>{product.description}</p>
            </Stack> 
            <Stack direction='horizontal' gap={5} className='justify-content-center align-items-center'>
                <p className='food-list-item-price'>{product.price}$</p>
                <Button variant="link" onClick={handleAddToCart} className='add-to-cart-btn' style={{background: 'transparent', border: 'none', padding: 0}}>
                  <img src={addToCart} alt="add to cart icon" />
                </Button>
            </Stack>
        </Stack>
        <FoodDetailsPopup show={showPopup} handleClose={handleClosePopup} product={product} /> 
    </>
  )
}

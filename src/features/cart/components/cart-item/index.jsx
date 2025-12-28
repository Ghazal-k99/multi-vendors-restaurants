import React from 'react'
import { Button, Stack } from 'react-bootstrap'
import { toast } from 'react-toastify'
import trach from '../../../../assets/svg/trash-icon.svg'
import foodImg from '../../../../assets/images/food-img.png'
import cartItemCheck from '../../../../assets/svg/cart-item-check.svg'
import { useCartStore } from '../../store/cart.js'
import './style.css'


export function CartItem({ item }) {
  const updateCart = useCartStore(state => state.updateCart)
  const deleteFromCart = useCartStore(state => state.deleteFromCart)

  if (!item) return null

  
  return (
    <Stack direction='horizontal' className='cart-item-container justify-content-between px-3 py-4 shadow-sm'>
        <Stack direction='horizontal' gap={3} className='details-container'> 
            <img src= {cartItemCheck} alt="cartItemCheck" width="30px" className='d-none d-md-block'/>
            <img className='cart-item-img d-none d-lg-block' src={item.product?.image || foodImg} alt={item.product?.name} width="200px" />
            <img className='cart-item-img d-lg-none' src={item.product?.image || foodImg} alt={item.product?.name} width="80px" />
            <Stack className='justify-content-between'>
                <h5 className='product-name d-none d-lg-block'>{item.product?.name}</h5>
                <h6 className='product-name d-lg-none mb-1'>{item.product?.name}</h6>
                <Stack direction='horizontal' gap={3} className='d-none d-lg-flex'>
                    <p className='discount'>{item.discount || 0}%</p>
                    <p className='price text-decoration-line-through'>{item.product?.price}$</p>
                </Stack>
                <Stack direction='horizontal' gap={2} className='d-lg-none'>
                    <small className='discount'>{item.discount || 0}%</small>
                    <small className='price text-decoration-line-through'>{item.product?.price}$</small>
                </Stack>
                <p className='discount-price d-none d-lg-block'>{item.total_price || item.product?.price}$</p>
                <p className='discount-price d-lg-none mb-0'>{item.total_price || item.product?.price}$</p>
            </Stack>
        </Stack>
        <Stack direction='vertical' className='justify-content-between align-items-end'>
            <Button className='delete-btn d-none d-lg-block' variant="link" onClick={() => deleteFromCart(item.id)} >
              <img src={trach} alt="trash" width="20px" />
            </Button>
            <Button className='delete-btn d-lg-none p-1' variant="link" onClick={() => deleteFromCart(item.id)} >
              <img src={trach} alt="trash" width="18px" />
            </Button>
            <Stack direction='horizontal' gap={2} className='justify-content-end align-items-center d-none d-lg-flex'>
                <Button className='minus-btn' onClick={() => updateCart(item.id, item.quantity - 1)}>-</Button>
                <p className='m-0'>{item.quantity}</p>
                <Button className='plus-btn' onClick={() => updateCart(item.id, item.quantity + 1)}>+</Button>
            </Stack>
        </Stack>
    </Stack>
  )
}
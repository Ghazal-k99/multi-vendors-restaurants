import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'
import { Stack } from 'react-bootstrap'
import { AppButton } from '../../../../shared/components/app-button'
import { useCartStore } from '../../store/cart.js'
import { useRestaurantStore } from "../../../restaurant-home/store/restaurant.js";
import { useAuthStore } from '../../../auth/store/auth';
import { LogInModal } from '../../../auth/components/restaurant-login-popup';
import './style.css'

export function OrderSummaryCard({ showConfirmButton = true }) {
  const totalPrice = useCartStore(state => state.totalPrice())
  const isLoggedIn = useAuthStore(state => state.isLoggedIn);
  const setRedirectAfterLogin = useAuthStore(
  state => state.setRedirectAfterLogin
);
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { currentRestaurant, fetchRestaurant } = useRestaurantStore();

   useEffect(() => {
      if (!currentRestaurant) fetchRestaurant(); // جلب بيانات المطعم مرة واحدة
    }, [currentRestaurant, fetchRestaurant]);

  const deliveryFee = 0
  
  const grandTotal = totalPrice + deliveryFee

  // Format numbers to 2 decimal places
  const formattedTotalPrice = (Number(totalPrice) || 0).toFixed(2)
  const formattedDeliveryFee = Number(deliveryFee).toFixed(2)
  const formattedGrandTotal = ((Number(totalPrice) || 0) + Number(deliveryFee)).toFixed(2)

  const handleCheckout = () => {
  if (!isLoggedIn) {
    setRedirectAfterLogin(`/restaurants/${currentRestaurant.slug}/cart/checkout`);
    setShowLoginModal(true);
    return;
  }
  navigate(`/restaurants/${currentRestaurant.slug}/cart/checkout`);
  };


  return (
    <>
    <div className='order-summary-container px-3 py-5 shadow-sm'>
      <h3 className='order-summary-title text-center mb-5'>Order Summary</h3>
      <Stack direction='horizontal' className='justify-content-between'>
        <h5 className='total-price-title'>Total Price</h5>
        <p className='total-price'>{formattedTotalPrice}$</p>
      </Stack>
      <Stack direction='horizontal' className='justify-content-between'>
        <h5 className='delivery-title'>Delivery</h5>
        <p className='delivery'>{formattedDeliveryFee}$</p>
      </Stack>
      <hr />
      <Stack direction='horizontal' className='justify-content-between'>
        <h5 className='grand-total-title'>Grand Total</h5>
        <p className='grand-total'>{formattedGrandTotal}$</p>
      </Stack>
      {showConfirmButton && (
        <div className='w-100 d-flex justify-content-center mt-4' onClick={handleCheckout}>
          <AppButton label="Checkout" color='white' />
        </div>
      )}    
    </div>
    <LogInModal
      show={showLoginModal}
      handleClose={() => setShowLoginModal(false)}
    />
    </>  
  )
}








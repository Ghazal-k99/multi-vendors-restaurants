import React from 'react'
import { Stack } from 'react-bootstrap'
import './style.css'
import visa from '../../../../assets/svg/visa.svg'
import mastercard from '../../../../assets/svg/mastercard.svg'
import paypal from '../../../../assets/svg/paypal.svg'
import payoneer from '../../../../assets/svg/payoneer.svg'
import googlepay from '../../../../assets/svg/google-pay.svg'


export function WeAcceptCard() {
  const paymentMethods = [visa, mastercard, paypal, payoneer, googlepay]

  return (
    <div className='we-accept-card-container px-3 py-5 shadow-sm'>
      <h3 className='we-accept-title text-center mb-5'>We Accept</h3>
      <Stack direction='horizontal' className='flex-wrap' gap={4}>
        {paymentMethods.map((method, index) => (
          <img key={index} src={method} alt="payment method" width='80px' />
        ))}
      </Stack>
    </div>
  )
}



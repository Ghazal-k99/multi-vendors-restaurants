import React from 'react'
import confirmCheck from '../../../../assets/svg/confirm-check.svg'
import { Stack } from 'react-bootstrap'
import { AppButton } from '../../../../shared/components/app-button'
import './style.css'
import { useNavigate } from 'react-router-dom'

export function Confirm() {
  const navigate = useNavigate()
  return (
    <Stack className='confirm-container justify-content-center align-items-center w-100 py-5' gap={5}>
        <img src={confirmCheck} alt="check icon" width='100px' />
        <p className='confirmation-ordered-successfully'>Confirmation ordered Successfully </p>
        <AppButton label='Go Home' color='white' onClick={() => navigate('/restaurants/:restaurantAdminId')} />
    </Stack>
  )
}



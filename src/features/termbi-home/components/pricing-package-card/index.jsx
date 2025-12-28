import React from 'react'
import { Stack } from 'react-bootstrap'
import "./style.css"
import check from "../../../../assets/svg/check.svg"
import { AppButton } from '../../../../shared/components/app-button'

export function PricingPackageCard({
    title,
    price,
    features
}) {
  return (
    <>
        <Stack className='pricing-package-card-container gap-5'>
            <h3 className='package-title'>{title}</h3>
            <h4 className='package-price'>{price}<span className='package-period ms-3'>/month</span></h4>
            <ul className='services-ul d-flex flex-column gap-3'>
                {features.map((feature, index) => (
                    <li key={index} className='service'><span className='check-span'><img src={check} alt="check" /></span>{feature}</li>
                ))}
            </ul>
            <AppButton label="Select Plan" BgColor='var(--color-light-red)' color='black' fontWeight='var(--font-weight-400)' fontSize='var(--font-size-18)' />
        </Stack>


    </>
  )
}



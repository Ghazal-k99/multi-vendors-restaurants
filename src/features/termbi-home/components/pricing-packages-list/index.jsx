import React from 'react'
import { Stack } from 'react-bootstrap'
import { PricingPackageCard } from '../pricing-package-card'
import './style.css'

export function PricingPackagesList() {
  const packages = [
    { title: "Free", price: "$0", features: ["Services", "Services", "Services", "Services", "Services"] },
    { title: "Premium", price: "$45", features: ["Reservation", "Ordering", "Marketing", "Services", "Services", "Services"] },
    { title: "Enterprise", price: "$75", features: ["Services", "Services", "Services", "Services", "Services", "Services"] }
  ]

  return (
    <Stack direction="horizontal" className='pricing-packages-list-container container justify-content-between align-items-center flex-wrap'>
        {packages.map((pkg, index) => (
          <PricingPackageCard key={index} title={pkg.title} price={pkg.price} features={pkg.features} />
        ))}
    </Stack>
  )
}



import React, { useState } from 'react'
import { RestaurantHeroSec } from '../components/restaurant-hero-sec'
import { RestaurantAboutUsSec } from '../components/restaurant-about-us-sec'
import { OurMenuSec } from '../components/our-menu-sec'
import './style.css'
import { Stack } from 'react-bootstrap'

export default function RestaurantHomePage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <>
      <Stack className='page-container'>
        <RestaurantHeroSec />
        <RestaurantAboutUsSec />
        <OurMenuSec selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      </Stack>
    </>
  )
}

import React from 'react'
import { RestaurantNavbar } from '../restaurant-navbar'
import { RestaurantFooter } from '../restaurant-footer'

export function RestaurantLayout({children}) {
  return (
    <div>
        <RestaurantNavbar />
        <main>
            {children}
        </main>
        <RestaurantFooter />    
    </div>
  )
}


import { lazy } from 'react'

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import CartPage from '../pages/cart-page.jsx';
import { RestaurantLayout } from '../../../shared/layout/restaurant-layout/index.jsx';


export const cartRoutes = [
    {
        path: "restaurants/:restaurantSlug/cart", 
        element: (
            <RestaurantLayout>
                <CartPage />
            </RestaurantLayout>
        ),
    },
]
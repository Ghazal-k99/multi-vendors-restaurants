import { lazy } from 'react'

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { RestaurantLayout } from '../../../shared/layout/restaurant-layout/index.jsx';
import CheckoutPage from '../pages/checkout-page.jsx';
import { YourOrderIsReady } from '../components/your-order-is-ready/index.jsx';
import { Confirm } from '../components/confirm/index.jsx';
import { ProtectedRoute } from '../guards/index.jsx';


export const checkoutRoutes = [
    {
        path: "restaurants/:restaurantSlug/cart/checkout", 
        element: (
            <ProtectedRoute>
            <RestaurantLayout>
                <CheckoutPage />
            </RestaurantLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: "restaurants/:restaurantSlug/cart/checkout/placeorder", 
        element: (
            <RestaurantLayout>
                <YourOrderIsReady />
            </RestaurantLayout>
        ),
    },
      {
        path: "restaurants/:restaurantSlug/cart/checkout/placeorder/confirm", 
        element: (
            <RestaurantLayout>
                <Confirm />
            </RestaurantLayout>
        ),
    },
]
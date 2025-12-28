import { lazy } from 'react'

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { RestaurantLayout } from '../../../shared/layout/restaurant-layout/index.jsx';
import ReservePage from '../pages/reserve-page.jsx';



export const reserveRoutes = [
    {
        path: "/restaurants/:restaurantSlug/reserve", 
        element: (
            <RestaurantLayout>
                <ReservePage />
            </RestaurantLayout>
        ),
    },
]
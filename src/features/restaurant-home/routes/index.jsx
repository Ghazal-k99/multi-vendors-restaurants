import { lazy } from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";

import { RestaurantLayout } from '../../../shared/layout/restaurant-layout/index.jsx';
import RestaurantHomePage from '../pages/restaurant-home-page.jsx';

export const restaurantHomeRoutes = [
    {
        path: "/restaurants/:restaurantSlug", 
        element: (
           <RestaurantLayout>
                <RestaurantHomePage />     
           </RestaurantLayout>
        ),
    },
]
import { lazy } from 'react'

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { RestaurantLayout } from '../../../shared/layout/restaurant-layout/index.jsx';
import ManageProfilePage from '../pages/manage-profile.jsx';


export const manageProfileRoutes = [
    {
        path: "restaurants/:restaurantSlug/profile", 
        element: (
            <RestaurantLayout>
                <ManageProfilePage />
            </RestaurantLayout>
        ),
    },
]
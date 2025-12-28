import { lazy } from 'react'

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";


import HomePage from '../pages/termbi-contactus.jsx';
import TermbiContactusPage from '../pages/termbi-contactus.jsx';
import { DefaultLayout } from '../../../shared/layout/default-layout/index.jsx';

export const termbiContactusRoutes = [
    {
        path: "/contactus", 
        element: (
            <DefaultLayout>
                <TermbiContactusPage />
            </DefaultLayout>
        ),
    },
]
import { lazy } from 'react'
import { DefaultLayout } from '../../../shared/layout/default-layout'
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import TermbiHomePage from '../pages/termbi-home-page.jsx';

export const termbiHomeRoutes = [
    {
        path: "/", 
        element: (
            <DefaultLayout>
                <TermbiHomePage />
            </DefaultLayout>
        ),
    },
]
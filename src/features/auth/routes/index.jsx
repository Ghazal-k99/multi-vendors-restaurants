import { lazy } from 'react'

import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import LoginPage from '../pages/login-page.jsx';
import RegisterPage from '../pages/register-page.jsx';


export const loginRoutes = [
    {
        path: "/login", 
        element: (
            <LoginPage /> 
        ),
    },
]

export const registerRoutes = [
    {
         path: "/register", 
        element: (
            <RegisterPage /> 
        ),
    },
]
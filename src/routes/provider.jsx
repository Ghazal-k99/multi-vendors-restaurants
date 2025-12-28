import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"; // ✅
import { lazy } from "react";
import { termbiHomeRoutes } from "../features/termbi-home/routes/index.jsx";
import { termbiContactusRoutes } from "../features/termbi-contactus/routes/index.jsx";
import { loginRoutes, registerRoutes } from "../features/auth/routes/index.jsx";
import { restaurantHomeRoutes } from "../features/restaurant-home/routes/index.jsx";
import { cartRoutes } from "../features/cart/routes/index.jsx";
import { manageProfileRoutes } from "../features/profile/routes/index.jsx";
import { reserveRoutes } from "../features/reserve/routes/index.jsx";
import { checkoutRoutes } from "../features/checkout/routes/index.jsx";

const routes = [
  {
    path: "/",
    element: <Outlet />,
    children: [
        ...termbiHomeRoutes,
        ...termbiContactusRoutes,
        ...loginRoutes,
        ...registerRoutes,
        ...restaurantHomeRoutes,
        ...cartRoutes,
        ...manageProfileRoutes,
        ...reserveRoutes,
        ...checkoutRoutes,
    ],
  },
];

const router = createBrowserRouter(routes);

export function AppRouterProvider() {
  return <RouterProvider router={router} />;
}
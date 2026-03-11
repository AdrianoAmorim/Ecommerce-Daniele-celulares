import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '../components/MainLayout';
import { Home } from '../pages/Home';
import { Catalog } from '../pages/Catalog';
import { Cart } from '../pages/Cart';
import { Checkout } from '../pages/Checkout';
import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Profile } from '../pages/Profile';
import { TradeInSummary } from '../pages/TradeInSummary';
import { RouteGuard } from './RouteGuard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'catalog', element: <Catalog /> },
      { path: 'cart', element: <Cart /> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: 'trade-in-summary', element: <TradeInSummary /> },
      {
        path: 'checkout',
        element: (
          <RouteGuard>
            <Checkout />
          </RouteGuard>
        ),
      },
      {
        path: 'profile',
        element: (
          <RouteGuard>
            <Profile />
          </RouteGuard>
        ),
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

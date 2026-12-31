import { ViewTransition } from "react";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from "react-router";
import CheckoutPage from "./pages/CheckoutPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductPage from "./pages/ProductPage";

function RootLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollRestoration />
      {/* the key makes the old page exit and the new one enter, instead of morphing between them */}
      <ViewTransition key={pathname} enter="page-enter" exit="page-exit" default="none">
        <Outlet />
      </ViewTransition>
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/products/:id", element: <ProductPage type="product" /> },
      { path: "/subscriptions/:id", element: <ProductPage type="subscription" /> },
      { path: "/checkout/:productId", element: <CheckoutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

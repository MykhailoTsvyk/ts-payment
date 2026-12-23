import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from "react-router";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";

const router = createBrowserRouter([
  {
    element: (
      <>
        <ScrollRestoration />
        <Outlet />
      </>
    ),
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/product", element: <ProductPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

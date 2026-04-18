import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Service from "./pages/Service";
import Order from "./pages/Order";
import AppLeyout from "./UI/AppLeyout";
import Home from "./UI/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import CustomerForm from "./pages/CustomerForm";
import Shipment from "./pages/Shipment";
import AdminDashboard from "./pages/AdminDashboard";
import { Flip, ToastContainer } from "react-toastify";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./pages/Login";

// Define the router
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <AdminDashboard />
      </PrivateRoute>
    ),
  },
  {
    element: <AppLeyout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/service", element: <Service /> },
      { path: "/contact", element: <Contact /> },
      { path: "/about", element: <About /> },
      { path: "/customer", element: <CustomerForm /> },
      { path: "/order/:customerId", element: <Order /> },
      { path: "/shipment/:orderId", element: <Shipment /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />;
      <ToastContainer
        autoClose={2000}
        position="top-center"
        transition={Flip}
      />
    </>
  );
}

export default App;

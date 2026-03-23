import React from 'react'
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Layout from './Layout/Layout';
import Home from './pages/Home';
import Notfound from './pages/Notfound';
import About from './pages/About';
import Careers from './pages/Careers';
import CareerDetails from './pages/CareerDetails';
import Contact from './pages/Contact';
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/career",
          element: <Careers />
        },
        {
          path: "/careerdetalis",
          element: <CareerDetails/>
        },
        {
          path: "/contact",
          element: <Contact/>
        }
      ]
    },
    {
      path: "*",
      element: <Notfound />
    }
  ]);
  return <RouterProvider router={router} />
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import Root from './components/MainLayout/Root';
import Hero from './components/Header/Hero';
import NotFoundPage from './components/ErrorPage/NotFoundPage';
import Home from './components/HomePage/Home';
import Details from './components/AllProducts/Details';
import CategoryPage from './components/AllProducts/CategoryPage';
import Dashboard from './components/Dashboard/Dashboard';
import Statistics from './components/AllProducts/Statistics';
import Profile from './components/Header/Profile';
import Contact from './pages/Contact';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import QandA from './pages/QandA';
import AdminDashboard from './components/Admin/AdminDashboard';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <NotFoundPage></NotFoundPage>,
    children: [
      {
        index: true,
        element: <Hero></Hero>
      },
      {
        path: '/home',
        element: <Home></Home>
      },
      {
        path: 'category/:slug',
        element: <CategoryPage></CategoryPage>
      },
      {
        path: 'details/:product_id',
        element: <Details></Details>
      },
      {
        path: "dashboard",
        element: <Dashboard></Dashboard>,
      },
      {
        path: "admin",
        element: <AdminDashboard />,
      },
      {
        path: '/statistics',
        element: <Statistics></Statistics>
      },
      {
        path: '/profile',
        element: <Profile></Profile>
      }
      ,
      {
        path: 'contact',
        element: <Contact></Contact>
      },
      {
        path: 'terms',
        element: <Terms></Terms>
      },
      {
        path: 'privacy',
        element: <Privacy></Privacy>
      },
      {
        path: 'q-and-a',
        element: <QandA></QandA>
      }
    ]
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

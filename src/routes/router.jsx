import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";
import Projects from "../pages/Projects";
import Tickets from "../pages/Tickets";
import Error from "../pages/Error";
import Users from "../pages/Users";
import MyTickets from "../pages/MyTickets";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <Dashboard />
      },
      {
        path: "projects",
        element: <Projects />
      },
      {
        path: "projects/:projectId",
        element: <Tickets />
      },
      {
        path:  "users",
        element: <Users />
      },
      {
        path:  "my-tickets",
        element: <MyTickets />
      },
      {
        path: "*",
        element: <Error/>
      }
    ]
  },
   {
    path: "*",
    element: <Error />  
  }
]);
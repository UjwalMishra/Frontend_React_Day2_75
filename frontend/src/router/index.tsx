import { createBrowserRouter } from "react-router";
import { MainLayout } from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import Uploads from "../pages/Uploads";
import Settings from "../pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "uploads",
        element: <Uploads />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
]);

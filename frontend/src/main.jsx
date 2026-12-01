import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  Router,
  RouterProvider,
  createBrowserRouter,
  Outlet,
} from "react-router-dom";
import "./index.css";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Services from "./pages/services/Services";
import Classes from "./pages/classes/Classes";
import Events from "./pages/events/Events";
import Contact from "./pages/contact/Contact";
import RouteHandler from "./components/routes/RouteHandler";

function RootLayout() {
  return (
    <>
      <RouteHandler />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/services", element: <Services /> },
      { path: "/classes", element: <Classes /> },
      { path: "/events", element: <Events /> },
      { path: "/contact", element: <Contact /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

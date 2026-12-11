import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter, Outlet } from "react-router-dom";
import "./index.css";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Services from "./pages/services/Services";
import Classes from "./pages/classes/Classes";
import Events from "./pages/events/Events";
import Contact from "./pages/contact/Contact";
import NotFound from "./pages/notFound/NotFound";
import Policies from "./pages/policies/Policies";

import AuthCallback from "./pages/auth/AuthCallback";
import RouteHandler from "./components/routes/RouteHandler";
import { AuthProvider } from "./context/AuthContext";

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
      { path: "/auth/callback", element: <AuthCallback /> },
      { path: "/policies", element: <Policies /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);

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
import Vision from "./pages/about/vision/Vision";
import Mission from "./pages/about/mission/Mission";
import Values from "./pages/about/values/Values";
import WebDev from "./pages/services/web/WebDev";
import AppDev from "./pages/services/app/AppDev";
import Graphic from "./pages/services/graphic/Graphic";
import Coding from "./pages/classes/coding/Coding";
import Computer from "./pages/classes/computer/Computer";
import Available from "./pages/events/available/Available";
import Host from "./pages/events/host/Host";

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
      {
        path: "/about",
        element: <About />,
        children: [
          { path: "vision", element: <Vision /> },
          { path: "mission", element: <Mission /> },
          { path: "values", element: <Values /> },
        ],
      },
      {
        path: "/services",
        element: <Services />,
        children: [
          { path: "web-development", element: <WebDev /> },
          { path: "app-development", element: <AppDev /> },
          { path: "graphic-design", element: <Graphic /> },
        ],
      },
      {
        path: "/classes",
        element: <Classes />,
        children: [
          { path: "coding", element: <Coding /> },
          { path: "computer", element: <Computer /> },
        ],
      },
      {
        path: "/events",
        element: <Events />,
        children: [
          { path: "host", element: <Host /> },
          { path: "available", element: <Available /> },
        ],
      },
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

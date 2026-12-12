import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_META = {
  "/": {
    title: "Radah Softwares - Built to move your forward",
    description: "",
  },
  "/about": {
    title: "Radah Softwares - About us",
    description: "",
  },
  "/services": {
    title: "Radah Softwares - Our services",
    description: "",
  },
  "/classes": {
    title: "Radah Softwares - Classes",
    description: "",
  },
  "/events": {
    title: "Radah Softwares - Radah events",
    description: "",
  },
  "/contact": {
    title: "Radah Softwares - Contact us",
    description: "",
  },
  "/policies": {
    title: "Radah Softwares - Our policies",
    description: "",
  },
};

function RouteHandler() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
    const meta = ROUTE_META[cleanPath] || ROUTE_META["/"];

    document.title = meta.title;

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement("meta");
      descTag.name = "description";
      document.head.appendChild(descTag);
    }
    descTag.setAttribute("content", meta.description);
  }, [pathname]);

  return null;
}

export default RouteHandler;

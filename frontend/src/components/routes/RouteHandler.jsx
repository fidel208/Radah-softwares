import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_META = {
  "/": {
    title: "Radah Softwares - Home",
    description:
      "Book local transit, private rides, car rentals, and carrier services across Kwale County with Mobilix Kenya.",
  },
  "/about": {
    title: "Radah Softwares - About us",
    description:
      "Learn about Mobilix, our mission to simplify local transit, private bookings, and vehicle rentals in Kwale County.",
  },
  "/services": {
    title: "Radah Softwares - Services",
    description:
      "Explore Mobilix local transit, private bookings, car hire, and carrier services across Kwale County.",
  },
  "/classes": {
    title: "Radah Softwares - Classes",
    description:
      "View, manage, and verify your Mobilix transit and booking tickets online.",
  },
  "/events": {
    title: "Radah Softwares - Events",
    description:
      "Reserve rides, private vehicles, and carrier services quickly with Mobilix online booking.",
  },
  "/contact": {
    title: "Radah Softwares - Contact us",
    description:
      "Get in touch with Mobilix Kenya for ride inquiries, fleet rentals, and customer support.",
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

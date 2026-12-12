import React from "react";
import "./Events.css";
import { Outlet } from "react-router-dom";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Connect from "../../components/connect/Connect";

function Events() {
  return (
    <>
      <Header />
      <div className="events"></div>
      <Outlet />
      <Connect />
      <Footer />
    </>
  );
}

export default Events;

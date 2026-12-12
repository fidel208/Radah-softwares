import React from "react";
import "./Services.css";
import { Outlet } from "react-router-dom";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Connect from "../../components/connect/Connect";

function Services() {
  return (
    <>
      <Header />
      <Outlet />
      <Connect />
      <Footer />
    </>
  );
}

export default Services;

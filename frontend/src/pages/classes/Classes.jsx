import React from "react";
import "./Classes.css";
import { Outlet } from "react-router-dom";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Connect from "../../components/connect/Connect";

function Classes() {
  return (
    <>
      <Header />
      <div className="classes"></div>
      <Outlet />
      <Connect />
      <Footer />
    </>
  );
}

export default Classes;

import React from "react";
import "./About.css";
import { Outlet } from "react-router-dom";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Connect from "../../components/connect/Connect";

function About() {
  return (
    <>
      <Header />
      <div className="about"></div>
      <Outlet />
      <Connect />
      <Footer />
    </>
  );
}

export default About;

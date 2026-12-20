import React from "react";

import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import Connect from "../../../components/connect/Connect";
import NotDeveloped from "../../../components/notDeveloped/NotDeveloped";

function Graphic() {
  return (
    <>
      <Header />
      <div className="graphic-dev"></div>
      <NotDeveloped />
      <Connect />
      <Footer />
    </>
  );
}

export default Graphic;

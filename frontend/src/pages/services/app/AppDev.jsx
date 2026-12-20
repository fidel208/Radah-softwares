import React from "react";

import Header from "../../../components/header/Header";
import Footer from "../../../components/footer/Footer";
import Connect from "../../../components/connect/Connect";
import NotDeveloped from "../../../components/notDeveloped/NotDeveloped";

function AppDev() {
  return (
    <>
      <Header />
      <div className="app-dev"></div>
      <NotDeveloped />
      <Connect />
      <Footer />
    </>
  );
}

export default AppDev;

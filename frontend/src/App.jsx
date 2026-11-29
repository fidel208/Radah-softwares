import React from "react";
import "./App.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Connect from "./components/connect/Connect";

function App() {
  return (
    <>
      <div className="app">
        <Header />
        <Connect />
        <Footer />
      </div>
    </>
  );
}

export default App;

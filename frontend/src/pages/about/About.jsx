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
      <div className="about">
        <div className="about-us-top">
          <h1>About us</h1>
          <p>
            We are a technology-driven organisation dedicated to bring bold
            ideas to life through smart software, standout design, and practical
            digital education.
          </p>
        </div>
        <div className="about-history">
          <h2>Our story</h2>
          <div className="history-desc">
            <div className="history-left"></div>
            <div className="hostory-right"></div>
          </div>
        </div>
        <div className="mission-vission">
          <div className="mission">
            <span id="mission-icon">
              <i className="fa-solid fa-hourglass-half"></i>
            </span>
            <div className="mission-words">
              <h3>Our mission</h3>
              <p></p>
            </div>
          </div>
          <div className="vission">
            <span id="vission-icon">
              <i className="fa-solid fa-eye"></i>
            </span>
            <div className="vission-words">
              <h3>Our vission</h3>
              <p></p>
            </div>
          </div>
        </div>
        <div className="core-values">
          <h2>Our core values</h2>
          <div className="core-values-cont">
            <span className="core-value">
              <span id="core-value-icon"></span>
              <div className="core-value-words"></div>
            </span>
            <span className="core-value">
              <span id="core-value-icon"></span>
              <div className="core-value-words"></div>
            </span>
            <span className="core-value">
              <span id="core-value-icon"></span>
              <div className="core-value-words"></div>
            </span>
            <span className="core-value">
              <span id="core-value-icon"></span>
              <div className="core-value-words"></div>
            </span>
          </div>
        </div>
      </div>
      <Outlet />
      <Connect />
      <Footer />
    </>
  );
}

export default About;

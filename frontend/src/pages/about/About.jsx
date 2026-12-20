import React from "react";
import "./About.css";
import { Outlet } from "react-router-dom";
import ScrollReaveal from "../../services/scroll/ScrollReaveal";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Connect from "../../components/connect/Connect";

function About() {
  return (
    <>
      <Header />
      <div className="about">
        <div className="about-us-top">
          <ScrollReaveal>
            <h1>About us</h1>
            <p>
              We are a technology-driven organisation dedicated to bring bold
              ideas to life through smart software, standout design, and
              practical digital education.
            </p>
          </ScrollReaveal>
        </div>
        <div className="about-history">
          <ScrollReaveal>
            <div className="about-history-words">
              <h2>OUR STORY</h2>
              <p>With years of building</p>
            </div>
            <div className="history-desc">
              <div className="history-left">
                <p>
                  Radah Softwares started in 2025, with a simple belief, to
                  great software and designs that can compete at a global
                  standard.
                </p>
                <p>
                  What began as a solo effort quickly grew through hands-on
                  execution. Over the past year, we have been focusing purely on
                  building custom web and mobile applications, crafting distinct
                  brand identities, powering event platforms, and equipping
                  learners through practical coding and computer classes. Every
                  project has sharpened our skills and expanded what we can
                  deliver.
                </p>
                <p>
                  Today, we are growing into a full-service organisation driven
                  by the same foundation, empowering minds through technology
                  and building solutions designed to move you forward.
                </p>
              </div>
              <div className="history-right">
                <h3>10+</h3>
                <p>Projects delivered</p>
              </div>
            </div>
          </ScrollReaveal>
        </div>
        <div className="mission-vission">
          <ScrollReaveal>
            <div className="mission">
              <span id="mission-icon">
                <i className="fa-solid fa-hourglass-half"></i>
              </span>
              <div className="mission-words">
                <h3>Our mission</h3>
                <p>
                  Empowering minds through technology. From custom software to
                  practical coding classes, we give people the knowledge and
                  tools to bring bold ideas to life.
                </p>
              </div>
            </div>
          </ScrollReaveal>
          <ScrollReaveal>
            <div className="vision">
              <span id="vision-icon">
                <i className="fa-solid fa-eye"></i>
              </span>
              <div className="vision-words">
                <h3>Our vision</h3>
                <p>
                  To bring bold ideas to life. We partner with creators and
                  businesses to transform big visions into functional software
                  and standout designs.
                </p>
              </div>
            </div>
          </ScrollReaveal>
        </div>
        <div className="core-values">
          <ScrollReaveal>
            <div className="core-values-top">
              <h2>OUR CORE VALUES</h2>
              <p>What motivates us</p>
            </div>
            <div className="core-values-cont">
              <span className="core-value">
                <span id="core-value-icon">
                  <i className="fa-solid fa-award"></i>
                </span>
                <div className="core-value-words">
                  <h3>Excellence</h3>
                  <p>
                    We build high quality software that work anywhere, anytime
                    while maintaining the highest standards.
                  </p>
                </div>
              </span>
              <span className="core-value">
                <span id="core-value-icon">
                  <i className="fa-solid fa-hand-fist"></i>
                </span>
                <div className="core-value-words">
                  <h3>Empowernment</h3>
                  <p>
                    We share our knowledge through coding and computer classes
                    to help others grow in the field of technology.
                  </p>
                </div>
              </span>
              <span className="core-value">
                <span id="core-value-icon">
                  <i className="fa-solid fa-bars-progress"></i>
                </span>
                <div className="core-value-words">
                  <h3>Progress</h3>
                  <p>
                    Everything we create is designed to solve problems and keep
                    you moving forward.
                  </p>
                </div>
              </span>
              <span className="core-value">
                <span id="core-value-icon">
                  <i className="fa-solid fa-handshake"></i>
                </span>
                <div className="core-value-words">
                  <h3>Collaboration</h3>
                  <p>
                    We believe that meaningful progres comes through teamwork,
                    knowledge sharing and bringing different talents together.
                  </p>
                </div>
              </span>
            </div>
          </ScrollReaveal>
        </div>
      </div>
      <Outlet />
      <Connect />
      <Footer />
    </>
  );
}

export default About;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import ScrollReaveal from "../../services/scroll/ScrollReaveal";

import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Connect from "../../components/connect/Connect";

const slogans = [
  "Built to move you forward.",
  "Bringing bold ideas to life.",
  "Empowering minds through technology.",
];

function Home() {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % slogans.length);
        setIsVisible(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <Header />
      <div className="home">
        <div className="home-top">
          <ScrollReaveal>
            <div className="home-top-words">
              <h1
                className={`rotating-sentence ${isVisible ? "fade-in" : "fade-out"}`}
              >
                {slogans[index]}
              </h1>
              <p>
                An established organisation that entails building scalable
                software solutions that easen our daily works.
              </p>
            </div>
            <div className="home-top-buttons">
              <Link to={"/services"}>
                <button id="services-btn">Our services </button>
              </Link>
              <Link to={"/contact"}>
                <button id="touch-btn">Get in touch</button>
              </Link>
            </div>
          </ScrollReaveal>
        </div>
        <div className="our-work">
          <span>
            <span id="work-icon">
              <span className="material-symbols-outlined">calendar_month</span>
            </span>
            <div className="work-words">
              <h2>2+</h2>
              <p>Years experience</p>
            </div>
          </span>
          <span>
            <span id="work-icon">
              <span className="material-symbols-outlined">
                assignment_turned_in
              </span>
            </span>
            <div className="work-words">
              <h2>10+</h2>
              <p>Projects completed</p>
            </div>
          </span>
          <span>
            <span id="work-icon">
              <span className="material-symbols-outlined">kid_star</span>
            </span>
            <div className="work-words">
              <h2>95%</h2>
              <p>Customer satisfaction</p>
            </div>
          </span>
        </div>
        <div className="what-we-offer">
          <ScrollReaveal>
            <div className="offer-top">
              <h3>WHAT WE OFFER</h3>
              <p id="offer-head-2">We build more than softwares</p>
              <p>
                From custom web applications and mobile applications to clean
                UI/UX designs and tech classes.
              </p>
            </div>
            <div className="home-services">
              <div id="home-service">
                <span id="home-service-icon">
                  <span className="material-symbols-outlined">web</span>
                </span>
                <div className="home-service-words">
                  <h3>Web applications</h3>
                  <p>
                    We build fast, responsive, and scalable websites and web
                    applications made to elevate your brand and drive real
                    business growth.
                  </p>
                  <Link to={"/services/web-development"}>
                    Learn more{" "}
                    <span className="material-symbols-outlined">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </div>
              <div id="home-service">
                <span id="home-service-icon">
                  <span className="material-symbols-outlined">mobile</span>
                </span>
                <div className="home-service-words">
                  <h3>Mobile applications</h3>
                  <p>
                    From concept to launch, we develop custom mobile and desktop
                    applications tailored to solve complex problems with
                    enhanced user experiences.
                  </p>
                  <Link to={"/services/app-development"}>
                    Learn more{" "}
                    <span className="material-symbols-outlined">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </div>
              <div id="home-service">
                <span id="home-service-icon">
                  <span className="material-symbols-outlined">palette</span>
                </span>
                <div className="home-service-words">
                  <h3>Graphic design</h3>
                  <p>
                    We craft memorable brand identities, logos, and digital
                    visuals that communicate your message clearly and make your
                    business stand out.
                  </p>
                  <Link to={"/services/graphic-design"}>
                    Learn more{" "}
                    <span className="material-symbols-outlined">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </div>
              <div id="home-service">
                <span id="home-service-icon">
                  <span className="material-symbols-outlined">school</span>
                </span>
                <div className="home-service-words">
                  <h3>Tech classes</h3>
                  <p>
                    We equip beginners, students, and aspiring developers with
                    practical digital skills for the modern world.
                  </p>
                  <Link to={"/classes"}>
                    Learn more{" "}
                    <span className="material-symbols-outlined">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </div>
              <div id="home-service">
                <span id="home-service-icon">
                  <span className="material-symbols-outlined">
                    calendar_month
                  </span>
                </span>
                <div className="home-service-words">
                  <h3>Event management</h3>
                  <p>
                    We power seamless event experiences through smart booking,
                    ticketing, and event management solutions built for
                    organizers and attendees alike.
                  </p>
                  <Link to={"/events"}>
                    Learn more{" "}
                    <span className="material-symbols-outlined">
                      arrow_right_alt
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReaveal>
        </div>
      </div>
      <Connect />
      <Footer />
    </>
  );
}

export default Home;

import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <>
      <footer>
        <div className="footer">
          <div className="subscribe-cont">
            <div className="sub-first">
              <h2>Subscribe</h2>
              <p>Get the latest news and offers delivered to your inbox.</p>
            </div>
            <form className="sub-cont">
              <input
                type="email"
                name="sub-email"
                id="sub-email"
                placeholder="your@email.com"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
          <div className="footer-links">
            <div className="links-1">
              <h1>Radah Softwares</h1>
              <p>Built to move you forward</p>
              <div className="icons">
                <Link>
                  <i className="fa-brands fa-whatsapp"></i>
                </Link>
                <Link>
                  <i className="fa-solid fa-phone"></i>
                </Link>
                <Link>
                  <i className="fa-solid fa-envelope"></i>
                </Link>
              </div>
            </div>
            <div className="explore-links">
              <h2>Explore</h2>
              <ul>
                <li>
                  <Link to={"/services/web-development"}>Web development</Link>
                </li>
                <li>
                  <Link to={"/services/app-development"}>
                    Application development
                  </Link>
                </li>
                <li>
                  <Link to={"/services/graphic-design"}>Graphic design</Link>
                </li>
                <li>
                  <Link to={"/events"}>Events</Link>
                </li>
              </ul>
            </div>
            <div className="company-links">
              <h2>Company</h2>
              <ul>
                <li>
                  <Link to={"/about"}>Our history</Link>
                </li>
                <li>
                  <Link to={"/about/mission"}>Our mission</Link>
                </li>
                <li>
                  <Link to={"/about/vision"}>Our vision</Link>
                </li>
                <li>
                  <Link to={"/about/values"}>Our core values</Link>
                </li>
              </ul>
            </div>
            <div className="support-links">
              <h2>Support</h2>
              <ul>
                <li>
                  <Link to={"/contact"}>Contact us</Link>
                </li>
                <li>
                  <Link to={"/contact"}>Handles</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              &copy; {new Date().getFullYear()}. Radah Softwares. All rights
              reserved.
            </p>
            <div className="policies">
              <Link to={"/policies"}>Privacy policy</Link>
              <Link to={"/policies"}>Terms of service</Link>
              <Link to={"/policies"}>Cookies policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;

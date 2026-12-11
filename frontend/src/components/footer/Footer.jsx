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
            <span className="sub-cont">
              <input
                type="email"
                name="sub-email"
                id="sub-email"
                placeholder="your@email.com"
              />
              <button>Subscribe</button>
            </span>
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
                  <Link>Web development</Link>
                </li>
                <li>
                  <Link>Application development</Link>
                </li>
                <li>
                  <Link>Graphic design</Link>
                </li>
                <li>
                  <Link>Events</Link>
                </li>
              </ul>
            </div>
            <div className="company-links">
              <h2>Company</h2>
              <ul>
                <li>
                  <Link>Our history</Link>
                </li>
                <li>
                  <Link>Our mission</Link>
                </li>
                <li>
                  <Link>Our vision</Link>
                </li>
                <li>
                  <Link>Our core values</Link>
                </li>
              </ul>
            </div>
            <div className="support-links">
              <h2>Support</h2>
              <ul>
                <li>
                  <Link>Contact us</Link>
                </li>
                <li>
                  <Link>Handles</Link>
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

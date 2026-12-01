import React, { useState } from "react";
import "./Header.css";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [asideModal, setAsideModal] = useState(false);
  const handleHeaderAside = () => {
    if (asideModal === true) {
      setAsideModal(false);
    } else {
      setAsideModal(true);
    }
  };

  const [authModal, setAuthModal] = useState(false);
  const handleAuthModal = () => {
    if (authModal === true) {
      setAuthModal(false);
    } else {
      setAuthModal(true);
    }
  };

  const [authScreen, setAuthScreen] = useState("login");
  const handleCustomerAuth = () => {
    if (authScreen === "login") {
      setAuthScreen("register");
    } else {
      setAuthScreen("login");
    }
  };

  return (
    <>
      <header>
        <div className="header">
          <div className="left-head">
            <button
              className="menu-btn"
              type="button"
              onClick={handleHeaderAside}
            >
              <i className="fa-solid fa-bars"></i>
            </button>
            <Link>
              <div className="logo"></div>
              <h1>Radah Softwares</h1>
            </Link>
          </div>
          <nav className="header-links">
            <NavLink to={"/"}>Home</NavLink>
            <div className="nav-item">
              <NavLink to={"/about"}>
                About{" "}
                <span className="material-symbols-outlined dropdown-arrow">
                  keyboard_arrow_down
                </span>
              </NavLink>
              <div className="about-dropdown-links">
                <NavLink>Our mission</NavLink>
                <NavLink>Our vision</NavLink>
                <NavLink>Our core values</NavLink>
              </div>
            </div>
            <div className="nav-item">
              <NavLink to={"/services"}>
                Services{" "}
                <span className="material-symbols-outlined dropdown-arrow">
                  keyboard_arrow_down
                </span>
              </NavLink>
              <div className="services-dropdown-links">
                <NavLink>Web development</NavLink>
                <NavLink>App development</NavLink>
                <NavLink>Graphic design</NavLink>
              </div>
            </div>
            <div className="nav-item">
              <NavLink to={"/classes"}>
                Classes{" "}
                <span className="material-symbols-outlined dropdown-arrow">
                  keyboard_arrow_down
                </span>
              </NavLink>
              <div className="classes-dropdown-links">
                <NavLink>Coding classes</NavLink>
                <NavLink>Computer classes</NavLink>
              </div>
            </div>
            <div className="nav-item">
              <NavLink to={"/events"}>
                Events{" "}
                <span className="material-symbols-outlined dropdown-arrow">
                  keyboard_arrow_down
                </span>
              </NavLink>
              <div className="events-dropdown-links">
                <NavLink>Host an event</NavLink>
                <NavLink>Available events </NavLink>
              </div>
            </div>
            <NavLink to={"/contact"}>Contact</NavLink>
          </nav>
          <button
            className="signin-btn"
            type="button"
            onClick={handleAuthModal}
          >
            <i className="fa-regular fa-user"></i>
            Sign in
          </button>
        </div>
      </header>
      {asideModal && (
        <div className="header-aside-overlay" onClick={handleHeaderAside}>
          <div className="header-aside" onClick={(e) => e.stopPropagation()}>
            <div className="header-aside-top">
              <span>
                <i className="fa-regular fa-user"></i> Guest
              </span>
              <button
                className="menu-btn"
                type="button"
                onClick={handleHeaderAside}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <nav>
              <NavLink>
                <span className="material-symbols-outlined">home</span>Home
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">info</span>About us
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">history</span>Our
                history
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">code_xml</span>
                Services
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">palette</span>
                Graphic design
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">school</span>Classes
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">event</span>Events
              </NavLink>
              <NavLink>
                <span className="material-symbols-outlined">phone_in_talk</span>
                Contact us
              </NavLink>
            </nav>
            <Link id="logout-link">
              <button>
                <span className="material-symbols-outlined">logout</span>Sign
                out
              </button>
            </Link>
          </div>
        </div>
      )}
      {authModal && (
        <div className="auth-overlay" onClick={handleAuthModal}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <button
                className="modal-close-btn"
                type="button"
                onClick={handleAuthModal}
              >
                <span class="material-symbols-outlined">close</span>
              </button>
            </div>
            {authScreen === "login" && (
              <div className="login-container">
                <div className="login-top">
                  <span className="logo-image"></span>
                  <h2>Welcome back</h2>
                  <p>Login in to access your account</p>
                </div>
                <form>
                  <div className="form-div">
                    <label htmlFor="login-email">Email address</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">mail</span>
                      <input
                        type="email"
                        name="login-email"
                        id="login-email"
                        placeholder="your@email.com"
                      />
                    </span>
                  </div>
                  <div className="form-div">
                    <label htmlFor="password">Password</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">lock</span>
                      <input
                        type="password"
                        name="login-password"
                        id="login-password"
                        placeholder="Enter your password"
                      />
                    </span>
                  </div>
                  <span id="show-span">
                    <input type="checkbox" name="check" id="check" />
                    <label htmlFor="check">Show password</label>
                  </span>
                  <button id="form-btn">Login</button>
                </form>
                <div className="auth-separator">
                  <p>or continue with</p>
                </div>
                <Link>
                  <button id="google-btn">
                    {" "}
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Continue with Google
                  </button>
                </Link>
                <p id="switch">
                  Don't have an account?
                  <a
                    href=""
                    onClick={(e) => {
                      e.preventDefault();
                      handleCustomerAuth();
                    }}
                  >
                    Register
                  </a>
                </p>
              </div>
            )}
            {authScreen === "register" && (
              <div className="register-container">
                <div className="register-top">
                  <span className="logo-image"></span>
                  <h2>Create an account</h2>
                  <p>Fill in your details to create an account</p>
                </div>
                <form>
                  <div className="form-div">
                    <label htmlFor="register-name">Full name</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">person</span>
                      <input
                        type="text"
                        name="register-name"
                        id="register-name"
                        placeholder="eg. Fidel Muthomi"
                      />
                    </span>
                  </div>
                  <div className="form-div">
                    <label htmlFor="register-email">Email address</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">mail</span>
                      <input
                        type="email"
                        name="register-email"
                        id="register-email"
                        placeholder="your@email.com"
                      />
                    </span>
                  </div>
                  <div className="form-div">
                    <label htmlFor="register-password">Password</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">lock</span>
                      <input
                        type="password"
                        name="register-password"
                        id="register-password"
                        placeholder="Enter your password"
                      />
                    </span>
                  </div>
                  <span id="show-span">
                    <input type="checkbox" name="check" id="check" />
                    <label htmlFor="check">Show password</label>
                  </span>
                  <button id="form-btn">Create an account</button>
                </form>
                <div className="auth-separator">
                  <p>or continue with</p>
                </div>
                <Link>
                  <button id="google-btn">
                    {" "}
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    Continue with Google
                  </button>
                </Link>
                <p id="switch">
                  Alrady have an account?
                  <a
                    href=""
                    onClick={(e) => {
                      e.preventDefault();
                      handleCustomerAuth();
                    }}
                  >
                    Sign in
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Header;

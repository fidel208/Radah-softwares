import React, { useState } from "react";
import "./Header.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const [asideModal, setAsideModal] = useState(false);
  const handleHeaderAside = () => {
    setAsideModal((prev) => !prev);
  };

  const [authModal, setAuthModal] = useState(false);
  const handleAuthModal = () => {
    setError("");
    setLoading(false);
    setAuthModal((prev) => !prev);
  };

  const [authScreen, setAuthScreen] = useState("login");
  const handleCustomerAuth = () => {
    setError("");
    setAuthScreen((prev) => (prev === "login" ? "register" : "login"));
  };

  const { client, login, register, logout } = useAuth();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showRegisterPass, setShowRegisterPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const getApiErrorMessage = (err, fallback) => {
    const data = err.response?.data;
    if (Array.isArray(data?.errors) && data.errors.length > 0) {
      return data.errors[0].msg || data.errors[0].message || fallback;
    }
    if (!err.response && err.request) {
      return "Cannot reach the server. Please make sure the backend is running.";
    }
    return data?.message || data?.error || fallback;
  };

  const resetAuthForm = () => {
    setLoginEmail("");
    setLoginPassword("");
    setRegisterName("");
    setRegisterEmail("");
    setRegisterPassword("");
    setError("");
    setLoading(false);
    setAuthModal(false);
    navigate("/");
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(loginEmail, loginPassword);
      resetAuthForm();
    } catch (err) {
      setLoading(false);
      setError(getApiErrorMessage(err, "Invalid email or password."));
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(registerName, registerEmail, registerPassword);
      resetAuthForm();
    } catch (err) {
      setLoading(false);
      setError(getApiErrorMessage(err, "Registration failed."));
    }
  };

  const handleGoogleAuth = () => {
    window.location.href = `${API_BASE_URL}/api/auth/google`;
  };

  const handleLogout = () => {
    logout();
    setAsideModal(false);
    navigate("/");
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
            <Link to="/">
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
                <Link to={"/about/mission"}>Our mission</Link>
                <Link to={"/about/vision"}>Our vision</Link>
                <Link to={"/about/values"}>Our core values</Link>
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
                <Link to={"/services/web-development"}>Web development</Link>
                <Link to={"/services/app-development"}>App development</Link>
                <Link to={"/services/graphic-design"}>Graphic design</Link>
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
                <Link to={"/classes/coding"}>Coding classes</Link>
                <Link to={"/classes/computer"}>Computer classes</Link>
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
                <Link to={"/events/host"}>Host an event</Link>
                <Link to={"/events/available"}>Available events </Link>
              </div>
            </div>
            <NavLink to={"/contact"}>Contact</NavLink>
          </nav>
          {client ? (
            <div className="user-menu">
              <button className="signin-btn" type="button">
                <i className="fa-regular fa-user"></i>
                <span className="signin-name">{client.name}</span>
                <span className="material-symbols-outlined dropdown-arrow">
                  keyboard_arrow_down
                </span>
              </button>
              <div className="user-dropdown">
                <NavLink to="/profile">
                  <span className="material-symbols-outlined">person</span>
                  Profile
                </NavLink>
                <button
                  type="button"
                  className="user-logout-btn"
                  onClick={handleLogout}
                >
                  <span className="material-symbols-outlined">logout</span>
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <button
              className="signin-btn"
              type="button"
              onClick={handleAuthModal}
              title="Click to sign in"
            >
              <i className="fa-regular fa-user"></i>
              Sign in
            </button>
          )}
        </div>
      </header>
      {asideModal && (
        <div className="header-aside-overlay" onClick={handleHeaderAside}>
          <div className="header-aside" onClick={(e) => e.stopPropagation()}>
            <div className="header-aside-top">
              <span>
                <i className="fa-regular fa-user" id="phone-user-icon"></i>{" "}
                {client ? (
                  <div>
                    <p id="aside-client-name">{client.name}</p>
                    <p id="aside-client-email">{client.email}</p>
                  </div>
                ) : (
                  <p>Guest</p>
                )}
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
              <NavLink to={"/"} onClick={handleHeaderAside}>
                <span className="material-symbols-outlined">home</span>Home
              </NavLink>
              <NavLink to={"/about"} onClick={handleHeaderAside}>
                <span className="material-symbols-outlined">history</span>Our
                history
              </NavLink>
              <NavLink
                to={"/services/web-development"}
                onClick={handleHeaderAside}
              >
                <span className="material-symbols-outlined">code_xml</span>
                Web development
              </NavLink>
              <NavLink
                to={"/services/app-development"}
                onClick={handleHeaderAside}
              >
                <span className="material-symbols-outlined">mobile</span>
                App development
              </NavLink>
              <NavLink
                to={"/services/graphic-design"}
                onClick={handleHeaderAside}
              >
                <span className="material-symbols-outlined">palette</span>
                Graphic design
              </NavLink>
              <NavLink to={"/classes"} onClick={handleHeaderAside}>
                <span className="material-symbols-outlined">school</span>Classes
              </NavLink>
              <NavLink to={"/events"} onClick={handleHeaderAside}>
                <span className="material-symbols-outlined">event</span>Events
              </NavLink>
              <NavLink to={"/contact"} onClick={handleHeaderAside}>
                <span className="material-symbols-outlined">phone_in_talk</span>
                Contact us
              </NavLink>
            </nav>
            {client ? (
              <button id="logout-link" type="button" onClick={handleLogout}>
                <span className="material-symbols-outlined">logout</span>Sign
                out
              </button>
            ) : (
              <button
                id="login-link"
                type="button"
                onClick={() => {
                  handleHeaderAside();
                  handleAuthModal();
                }}
              >
                <span className="material-symbols-outlined">login</span>Sign in
              </button>
            )}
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
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {authScreen === "login" && (
              <div className="login-container">
                <div className="login-top">
                  <span className="logo-image"></span>
                  <h2>Welcome back</h2>
                  <p>Login in to access your account</p>
                </div>
                <form onSubmit={handleLoginSubmit}>
                  {error && <p id="auth-errors">{error}</p>}
                  <div className="form-div">
                    <label htmlFor="login-email">Email address</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">mail</span>
                      <input
                        type="email"
                        name="login-email"
                        id="login-email"
                        placeholder="your@email.com"
                        autoComplete="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        required
                      />
                    </span>
                  </div>
                  <div className="form-div">
                    <label htmlFor="login-password">Password</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">lock</span>
                      <input
                        type={showLoginPass ? "text" : "password"}
                        name="login-password"
                        id="login-password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                      />
                    </span>
                  </div>
                  <span id="show-span">
                    <input
                      type="checkbox"
                      name="login-check"
                      id="login-check"
                      checked={showLoginPass}
                      onChange={() => setShowLoginPass((prev) => !prev)}
                    />
                    <label htmlFor="login-check">Show password</label>
                  </span>
                  <button id="form-btn" type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                  </button>
                </form>
                <div className="auth-separator">
                  <p>or continue with</p>
                </div>
                <button
                  id="google-btn"
                  type="button"
                  onClick={handleGoogleAuth}
                >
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
                <form onSubmit={handleRegisterSubmit}>
                  {error && <p id="auth-errors">{error}</p>}
                  <div className="form-div">
                    <label htmlFor="register-name">Full name</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">person</span>
                      <input
                        type="text"
                        name="register-name"
                        id="register-name"
                        placeholder="eg. Fidel Muthomi"
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        required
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
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        required
                      />
                    </span>
                  </div>
                  <div className="form-div">
                    <label htmlFor="register-password">Password</label>
                    <span className="form-span">
                      <span className="material-symbols-outlined">lock</span>
                      <input
                        type={showRegisterPass ? "text" : "password"}
                        name="register-password"
                        id="register-password"
                        placeholder="Enter your password"
                        autoComplete="new-password"
                        minLength={8}
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        required
                      />
                    </span>
                  </div>
                  <span id="show-span">
                    <input type="checkbox" name="agree" id="agree" required />
                    <label htmlFor="agree">
                      Agree to <a href="">terms and conditions</a>
                    </label>
                  </span>
                  <button id="form-btn" type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Create an account"}
                  </button>
                </form>
                <div className="auth-separator">
                  <p>or continue with</p>
                </div>
                <button
                  id="google-btn"
                  type="button"
                  onClick={handleGoogleAuth}
                >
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
                <p id="switch">
                  Already have an account?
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

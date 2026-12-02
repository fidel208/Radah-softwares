import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import "./NotFound.css";

function NotFound() {
  return (
    <>
      <div className="not-found">
        <Header />
        <div className="error-div">
          <h1>Error 404</h1>
          <p>Page not found</p>
          <Link to={"/"}>
            <button>Go home</button>
          </Link>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default NotFound;

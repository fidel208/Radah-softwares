import React from "react";
import { Link } from "react-router-dom";
import "./Connect.css";

function Connect() {
  return (
    <>
      <section>
        <div className="connect">
          <p id="connect-top">
            <b>Have an idea? Let's connect</b>
          </p>
          <p id="connect-sent">
            Let us turn our vision into a powerful, reliable software
            application.
          </p>
          <Link>
            <button>Contact us</button>
          </Link>
        </div>
      </section>
    </>
  );
}

export default Connect;

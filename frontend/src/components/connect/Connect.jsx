import React from "react";
import { Link } from "react-router-dom";
import "./Connect.css";
import ScrollReaveal from "../../services/scroll/ScrollReaveal";

function Connect() {
  return (
    <>
      <section>
        <ScrollReaveal>
          <img src="idea.svg" alt="idea-illustration" id="idea-ill" />
          <div className="connect">
            <p id="connect-top">
              <b>Have an idea in mind?</b>
            </p>
            <p id="connect-sent">
              Let us turn our vision into a powerful, reliable software
              application.
            </p>
            <Link to={"/contact"}>
              <button>Contact us</button>
            </Link>
          </div>
        </ScrollReaveal>
      </section>
    </>
  );
}

export default Connect;

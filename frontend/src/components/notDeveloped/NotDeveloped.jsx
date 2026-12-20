import React from "react";
import "./NotDeveloped.css";

import ScrollReaveal from "../../services/scroll/ScrollReaveal";

function NotDeveloped() {
  return (
    <>
      <div className="not-developed">
        <ScrollReaveal>
          <h1>Page not developed yet</h1>
          <p>We are working on it. Please check back later.</p>
        </ScrollReaveal>
      </div>
    </>
  );
}

export default NotDeveloped;

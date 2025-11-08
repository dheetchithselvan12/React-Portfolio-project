import React from "react";
import { Link } from "react-scroll";
import "./TopContent.css";

const TopContent = () => {
  return (
    <div className="topContent">
      <div className="topContent__container">
        <h1>Dheetchith Selvan</h1>
        <p>A Professtional Web and App Devloper</p>
        <a href="#">
          <button className="topContent__dowlBtn">Download CV</button>
        </a>
        <Link to="projects" smooth={true} duration={500}>
          <button className="topContent__workBtn">My Work</button>
        </Link>
      </div>
    </div>
  );
};

export default TopContent;

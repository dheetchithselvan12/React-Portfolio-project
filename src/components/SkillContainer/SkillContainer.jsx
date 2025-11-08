import React from "react";
import { Element } from "react-scroll";
import skillingImg from "../../assets/img2.jpg";
import LinearProgress from "@mui/material/LinearProgress";
import "./SkillContainer.css";

const SkillContainer = () => {
  return (
    <Element className="skillContainer" id="skills">
      <div className="skillContainer__image">
        <img src={skillingImg} alt="" />
      </div>
      <div className="skillContainer__text">
        <h2>SKILLSETS</h2>
        <div className="skillContainer__skillSet">
          <h5>HTML</h5>
          <div className="skillContainer__slider skillContainer__slider1">
            <LinearProgress variant="determinate" value={90} />
          </div>
        </div>
        <div className="skillContainer__skillSet">
          <h5>CSS</h5>
          <div className="skillContainer__slider skillContainer__slider1">
            <LinearProgress variant="determinate" value={85} />
          </div>
        </div>
        <div className="skillContainer__skillSet">
          <h5>JavaScript</h5>
          <div className="skillContainer__slider skillContainer__slider1">
            <LinearProgress variant="determinate" value={75} />
          </div>
        </div>
        <div className="skillContainer__skillSet">
          <h5>React</h5>
          <div className="skillContainer__slider skillContainer__slider1">
            <LinearProgress variant="determinate" value={69} />
          </div>
        </div>
        <div className="skillContainer__skillSet">
          <h5>Node.js</h5>
          <div className="skillContainer__slider skillContainer__slider1">
            <LinearProgress variant="determinate" value={50} />
          </div>
        </div>
      </div>
    </Element>
  );
};

export default SkillContainer;

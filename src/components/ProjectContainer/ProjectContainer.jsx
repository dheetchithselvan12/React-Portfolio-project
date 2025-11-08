import React from "react";
import { Element } from "react-scroll";
import Project from "../Project/Project";
import "./ProjectContainer.css";

const ProjectContainer = () => {
  const projects = [
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.7jpR1fZDpLLZXmA3eKv-_AHaFC?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Facebook",
      desc: "Lorem Ipsum is aaconly useand publidustry Iomanrem Ipsum is aaconly useand publidustryrem Ipsum is aaconly useand publidustry rem Ipsum is aaconly useand publidustry ",
      link: "www.google.com",
    },
    {
      img: "src/assets/project.jpg",
      title: "Facebook",
      desc: "Lorem Ipsum is aaconly useand publidustry Iomanrem Ipsum is aaconly useand publidustryrem Ipsum is aaconly useand publidustry rem Ipsum is aaconly useand publidustry ",
      link: "www.google.com",
    },
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.7jpR1fZDpLLZXmA3eKv-_AHaFC?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Facebook",
      desc: "Lorem Ipsum is aaconly useand publidustry Iomanrem Ipsum is aaconly useand publidustryrem Ipsum is aaconly useand publidustry rem Ipsum is aaconly useand publidustry ",
      link: "www.google.com",
    },
    {
      img: "src/assets/project.jpg",
      title: "Facebook",
      desc: "Lorem Ipsum is aaconly useand publidustry Iomanrem Ipsum is aaconly useand publidustryrem Ipsum is aaconly useand publidustry rem Ipsum is aaconly useand publidustry ",
      link: "www.google.com",
    },
    {
      img: "https://tse3.mm.bing.net/th/id/OIP.7jpR1fZDpLLZXmA3eKv-_AHaFC?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Facebook",
      desc: "Lorem Ipsum is aaconly useand publidustry Iomanrem Ipsum is aaconly useand publidustryrem Ipsum is aaconly useand publidustry rem Ipsum is aaconly useand publidustry ",
      link: "www.google.com",
    },
    {
      img: "src/assets/project.jpg",
      title: "Facebook",
      desc: "Lorem Ipsum is aaconly useand publidustry Iomanrem Ipsum is aaconly useand publidustryrem Ipsum is aaconly useand publidustry rem Ipsum is aaconly useand publidustry ",
      link: "www.google.com",
    },
  ];

  return (
    <Element className="projectContainer" id="projects">
      <h1>Projects</h1>
      <p>Here are some projectss which I done for improve my skills</p>
      <div className="projectContainer__projects">
        {projects.map((project, index) => {
          return (
            <Project
              key={index}
              img={project.img}
              title={project.title}
              desc={project.desc}
              link={project.link}
            />
          );
        })}
      </div>
    </Element>
  );
};

export default ProjectContainer;

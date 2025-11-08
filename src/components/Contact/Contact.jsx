import React from "react";
import { Element } from "react-scroll";
import { IconButton } from "@mui/material";
import { LinkedIn, Facebook, Instagram } from "@mui/icons-material";
import "./Contact.css";

const Contact = () => {
  return (
    <Element className="contact" id="contact">
      <h1>Contact</h1>
      <div className="contact__container">
        <p>
          Email:<span>selvan@gmail.com</span>
        </p>
        <p>
          Github Username:<span>@dheetchithselvan</span>
        </p>
        <div className="contact__icons">
          <a href="google.com">
            <IconButton>
              <LinkedIn />
            </IconButton>
          </a>
          <a href="google.com">
            <IconButton>
              <Facebook />
            </IconButton>
          </a>
          <a href="google.com">
            <IconButton>
              <Instagram />
            </IconButton>
          </a>
        </div>
      </div>
    </Element>
  );
};

export default Contact;

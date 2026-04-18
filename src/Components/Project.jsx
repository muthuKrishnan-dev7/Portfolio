import { useState } from "react";
import Me from "../assets/Me.jpeg";
import { BsBoxArrowUpRight } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import port from "../assets/port.png";
import plum from "../assets/plum.png";
import rbac from "../assets/rbac.png";

export default function Project() {
  let [project, setProject] = useState([
    {
      title: "Portfolio",
      tech: ["React JS"],
      desc: "My Personal Portfolio Website with Responsive and Interactive UI using ReactJS with Projects Showcase, Contact Form, and Smooth Animations Using AOS.",
      code: "https://github.com/muthuKrishnan-dev7/Portfolio",
      live: "https://muthukrishnan-dev7.github.io/Portfolio/",
      images: port,
    },
    {
      title: "Plumber site",
      tech: ["Html", "Css", "Bootstrap", "JS"],
      desc: "Plumber Service Website with Responsive and Interactive UserInterface using HTML, CSS, JavaScript with Service, Booking, Contact Form, and Call Support.",
      code: "https://github.com/muthuKrishnan-dev7/Plumber-Website",
      live: "https://muthukrishnan-dev7.github.io/Plumber-Website/",
      images: plum,
    },
    {
      title: "RBAC-Ecommerce",
      tech: ["React JS", "Mock API"],
      desc: "RBAC Ecommerce with Responsive and Interactive UI using ReactJS, Role Based Access Control (User Shopping, Admin CRUD with MockAPI - All Methods)",
      code: "https://github.com/muthuKrishnan-dev7/RBAC-EcommerceSite#",
      live: "https://muthukrishnan-dev7.github.io/RBAC-EcommerceSite/",
      images: rbac,
    },
    {
      title: "Login (JAVA)",
      tech: ["Html", "CSS", "JS", "Bootstrap"],
      desc: "Login System with Responsive UI using ReactJS, Backend Java Spring Boot, and PostgreSQL Database with Authentication & User Management.",
      code: "https://github.com/",
      live: "https://example.com",
      images: rbac,
    },
    {
      title: "Ecommerce C1",
      tech: ["Html", "CSS", "JS", "Bootstrap"],
      desc: "Pending Work",
      code: "https://github.com/",
      live: "https://example.com",
      images: plum,
    },
  ]);

  return (
    <div className="Projectpage scroll-section" id="Project">
      <div className="pjt1 flexbox">
        <div className="pjthd">
          <p className="flexbox">
            {" "}
            <span></span> WORK
          </p>
          <h3>FEATURED PROJECTS</h3>
        </div>
        {project.map(function (item, index) {
          return (
            <div className="pjtcard" key={index}>
              <div>
                <img src={item.images} alt="" />
              </div>
              <div>
                <h5>{item.title}</h5>
                {item.tech.map((t, i) => (
                  <span className="pjt-c-span" key={i}>
                    {t}
                  </span>
                ))}
                <p>{item.desc}</p>
                <div className="flexbox pjtbtnbox">
                  <button
                    className="flexbox"
                    onClick={() => window.open(item.code, "_blank")}
                  >
                    <BsBoxArrowUpRight />
                    Code
                  </button>
                  <button
                    className="flexbox"
                    onClick={() => window.open(item.live, "_blank")}
                  >
                    <FaGithub />
                    Live
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

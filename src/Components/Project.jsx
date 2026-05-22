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
            <span></span> WORK
          </p>
          <h3>FEATURED PROJECTS</h3>
        </div>
        <div className="pjtcard">
          <img src={rbac} alt="" />
          <h5>RBAC Ecommerce</h5>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore et
            expedita aut, vel nam suscipit ea modi iure quidem? Atque
            exercitationem aut.
          </p>
          <div className="spandiv">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>ReactJs</span>
            <span>Bootstrap</span>
          </div>
          <div className="btndiv">
            <button>
              Code
              <BsBoxArrowUpRight className="btni" />
            </button>
            <button>
              Live
              <FaGithub className="btni" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

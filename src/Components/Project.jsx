import { useState } from "react";
import Me from "../assets/Me.jpeg";
import { BsBoxArrowUpRight } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import portfolio from "../assets/portfolio.png";
import plumber from "../assets/Plumber.jpeg";
import POSs from "../assets/POS.jpg";
import Login from "../assets/Login.jpg";
import rbac from "../assets/rbac.png";
import { ImRoad } from "react-icons/im";

export default function Project() {
  let [project, setProject] = useState([
    {
      title: "Portfolio",
      tech: ["Html", "Css", "Bootstrap", "JS", "ReactJS"],
      desc: "My Personal Portfolio Website with Responsive and Interactive UI using ReactJS with Projects Showcase, Contact Form, and Smooth Animations Using AOS.",
      code: "https://github.com/muthuKrishnan-dev7/Portfolio",
      live: "https://krizh.vercel.app/",
      images: portfolio,
    },
    {
      title: "Plumber site",
      tech: ["Html", "Css", "Bootstrap", "JavaScript"],
      desc: "Plumber Service Website with Responsive and Interactive UserInterface using HTML, CSS, JavaScript with Service, Booking, Contact Form, and Call Support.",
      code: "https://github.com/muthuKrishnan-dev7/Plumber-Website",
      live: "https://muthukrishnan-dev7.github.io/Plumber-Website/",
      images: plumber,
    },
    {
      title: "POS System",
      tech: ["Java", "OOP", "Collection", "JDBC", "SQL"],
      desc: "Developed a retail_POS_billing System, with auto stock managing and bill generation Using Java, JDBC, SQL and Layered Architecture.",
      code: "https://github.com/muthuKrishnan-dev7/Retail-POS-System-Java-JDBC-SQL-",
      live: "https://github.com/muthuKrishnan-dev7/Retail-POS-System-Java-JDBC-SQL-",
      images: POSs,
    },
    {
      title: "Register_Login",
      tech: ["ReactJS", "Java", "Springboot", "BCrypt", "JWT", "SQL"],
      desc: "Login System with Responsive UI using ReactJS, Backend Java Spring Boot, and PostgreSQL Database with Authentication(JWT) & Password BCrypt.",
      code: "https://github.com/",
      live: "https://example.com",
      images: Login,
    },
    {
      title: "RBAC Ecommerce",
      tech: ["ReactJS", "Java", "Springboot", "JWT", "BCrypt", "SQL"],
      desc: "[-Ongoing-] Developed a Role Based Access Ecommerce System using JWT, Authentication and Authorization by JWT_role for Admin & Sellers & Users.",
      code: "Ongoing",
      live: "Ongoing",
      images: rbac,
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
        <div className="pjtcontainer">
          {/* ===== Project Card ===== */}
          {project.map((e) => {
            return (
              <div className="pjtcard">
                <img src={e.images} alt="" />
                <h5>{e.title}</h5>
                <p>{e.desc}</p>
                <div className="spandiv">
                  {e.tech.map((t, index) => {
                    return <span key={index}>{t}</span>;
                  })}
                </div>
                <div className="btndiv">
                  <button
                    onClick={() => {
                      window.open(e.code, "_blank");
                    }}
                  >
                    Code
                    <BsBoxArrowUpRight className="btni" />
                  </button>
                  <button
                    onClick={() => {
                      window.open(e.live, "_blank");
                    }}
                  >
                    Live
                    <FaGithub className="btni" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

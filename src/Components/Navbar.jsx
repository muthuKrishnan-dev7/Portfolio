import { useState } from "react";
import { FaBars } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import { ImHome3 } from "react-icons/im";
import { IoPerson } from "react-icons/io5";
import { AiFillThunderbolt } from "react-icons/ai";
import { MdWindow } from "react-icons/md";
import { BsEnvelope } from "react-icons/bs";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";

export default function Navbar() {
  let [drawer, setdrawer] = useState(false);

  const Hire = () => {
    const phoneNumber = "917418601571";
    const Fullmsg = "Enquiry For Hiring";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(Fullmsg)}`;
    window.open(url, "_blank");
  };

  const Whatsapp = () => {
    const phoneNumber = "917418601571";
    const Fullmsg = "Whatsapp Message";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(Fullmsg)}`;
    window.open(url, "_blank");
  };

  return (
    <nav className="row">
      {/* ====== Left Nav =====*/}
      <div className="col col-9 col-md-3 nav1 flexbox">
        <div className="logo-mark flexbox">
          <span>MK</span>
        </div>
        <div className="logo-mark2 flexbox">
          <h6>KRISHNA</h6>
          <span>PORTFOLIO</span>
        </div>
      </div>
      {/* ===== Right Nav ===== */}
      <div className="col col-3 col-md-9 nav2 flexbox">
        <span className="flexbox navslidebar">
          <FaBars onClick={() => setdrawer(true)} />
        </span>
        <div className="navlinks">
          <span
            onClick={() =>
              document
                .getElementById("Home")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Home
          </span>
          <span
            onClick={() =>
              document
                .getElementById("About")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            About
          </span>
          <span
            onClick={() =>
              document
                .getElementById("Skill")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Skill
          </span>
          <span
            onClick={() =>
              document
                .getElementById("Project")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Projects
          </span>
          <span
            onClick={() =>
              document
                .getElementById("Contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact
          </span>
          <span className="hirelink" onClick={Hire}>
            <GoArrowUpRight className="hirearrow" />
            Hire me
          </span>
        </div>
      </div>
      {/* ===== Drawer Nav ===== */}
      <div className={drawer == true ? "drawer draweropen" : "drawer"}>
        <div className="drawer1 flexbox">
          <span className="flexbox">MK.DEV</span>
          <span className="fs-3" onClick={() => setdrawer(false)}>
            <RxCross1 />
          </span>
        </div>
        <div className="drawer2 flexbox">
          <span
            className="flexbox"
            onClick={() => {
              setdrawer(false);
              document
                .getElementById("Home")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>
              <ImHome3 />
            </span>
            Home
          </span>
          <span
            className="flexbox"
            onClick={() => {
              setdrawer(false);
              document
                .getElementById("About")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="flexbox">
              <IoPerson />
            </span>
            About
          </span>
          <span
            className="flexbox"
            onClick={() => {
              setdrawer(false);
              document
                .getElementById("Skill")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="flexbox">
              <AiFillThunderbolt />
            </span>
            SKills
          </span>
          <span
            className="flexbox"
            onClick={() => {
              setdrawer(false);
              document
                .getElementById("Project")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="flexbox">
              <MdWindow />
            </span>
            Projects
          </span>
          <span
            className="flexbox"
            onClick={() => {
              setdrawer(false);
              document
                .getElementById("Contact")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="flexbox">
              <BsEnvelope />
            </span>
            Contact
          </span>
        </div>
        <div className="drawer3 flexbox">
          <div className="drawericons flexbox">
            <span
              className="flexbox"
              onClick={() =>
                window.open("https://github.com/muthuKrishnan-dev7")
              }
            >
              <FaGithub />
            </span>
            <span
              className="flexbox"
              onClick={() =>
                window.open("https://www.linkedin.com/in/muthukrishnan514/")
              }
            >
              <FaLinkedin />
            </span>
            <span className="flexbox">
              <FaInstagram />
            </span>
            <span className="flexbox" onClick={Whatsapp}>
              <FaWhatsapp />
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

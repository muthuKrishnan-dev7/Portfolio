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

  console.log(drawer);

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
          <span>Home</span>
          <span>About</span>
          <span>Skill</span>
          <span>Projects</span>
          <span>Contact</span>
          <span className="hirelink">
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
          <span className="flexbox" onClick={() => setdrawer(false)}>
            <span className="flexbox">
              <ImHome3 />
            </span>
            Home
          </span>
          <span className="flexbox" onClick={() => setdrawer(false)}>
            <span className="flexbox">
              <IoPerson />
            </span>
            About
          </span>
          <span className="flexbox" onClick={() => setdrawer(false)}>
            <span className="flexbox">
              <AiFillThunderbolt />
            </span>
            SKills
          </span>
          <span className="flexbox" onClick={() => setdrawer(false)}>
            <span className="flexbox">
              <MdWindow />
            </span>
            Projects
          </span>
          <span className="flexbox" onClick={() => setdrawer(false)}>
            <span className="flexbox">
              <BsEnvelope />
            </span>
            Contact
          </span>
        </div>
        <div className="drawer3 flexbox">
          <div className="drawericons flexbox">
            <span className="flexbox">
              <FaGithub />
            </span>
            <span className="flexbox">
              <FaLinkedin />
            </span>
            <span className="flexbox">
              <FaInstagram />
            </span>
            <span className="flexbox">
              <FaWhatsapp />
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

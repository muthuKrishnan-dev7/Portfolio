import me from "../assets/Me.jpeg";
import { FaEye } from "react-icons/fa";
import { IoPaperPlaneOutline } from "react-icons/io5";

export default function Home() {
  return (
    <div className="Homepage">
      <div className="home1">
        <div className="hbox1">
          <p className="flexbox">
            <div></div>AVAILABLE FOR WORK
          </p>
          <h2>
            <span>MUTHU</span> <br />
            <span>KRISHNAN</span>
          </h2>
          <p>
            Mathematics Student & Aspiring Full-Stack Developer skilled in
            building real-world projects using React.js, Spring Boot, and
            full-stack technologies.
          </p>
        </div>
      </div>
      <div className="home2">
        <div>
          <img src={me} alt="MKImg" />
        </div>
        <div>
          <p>MUTHU KRISHNAN R</p>
          <p>Maths Student • Full Stack Dev</p>
        </div>
      </div>
      <div className="home3">
        <div className="flexbox">
          <div className="flexbox">
            1+ <br /> <span>YEARS CODING</span>
          </div>
          {/* <span className="hline"></span> */}
          <div className="flexbox">
            4+ <br /> <span>OWN PROJECTS</span>
          </div>
          {/* <span className="hline"></span> */}
          <div className="flexbox">
            1+ <br /> <span>CLIENT PROJECTS</span>
          </div>
        </div>
        <div className="flexbox">
          <button className="flexbox">
            <FaEye /> View Work
          </button>
          <button className="flexbox">
            <IoPaperPlaneOutline /> Contact
          </button>
        </div>
      </div>
    </div>
  );
}

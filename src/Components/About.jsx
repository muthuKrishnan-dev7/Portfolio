import Me from "../assets/Me.jpeg";
import Resume from "../assets/MuthuKrishnan_SoftwareDeveloper.pdf";
import { MdOutlineFileDownload } from "react-icons/md";

export default function About() {
  return (
    <div className="Aboutpage row scroll-section" id="About">
      <div className="about1 h-100 col-12">
        <img src={Me} alt="MyImage" />
      </div>
      <div className="about2 h-100 col-12">
        <p className="flexbox">
          <span></span> ABOUT ME
        </p>
        <h2>CRAFTING DIGITAL EXPERIENCE</h2>
        <p>
          "I'm a Maths graduate and a fresher who is passionate about building
          web applications that are both functional and visually attractive. I
          enjoy combining design and development to create clean and
          user-friendly experiences."
        </p>
        <div className="abouttable">
          <table>
            <tbody>
              <tr>
                <td>
                  <span>Name</span>
                  <br /> Muthu Krishnan
                </td>
                <td>
                  <span> Degree</span>
                  <br /> B.Sc., Maths
                </td>
              </tr>
            </tbody>
            <tbody>
              <tr>
                <td>
                  <span>University</span>
                  <br /> MSU-Tirunelveli
                </td>
                <td>
                  <span>Status</span>
                  <br /> Open To Work
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <button onClick={() => window.open(Resume) }>
          <MdOutlineFileDownload className="downloadi" /> Download CV
        </button>
      </div>
    </div>
  );
}

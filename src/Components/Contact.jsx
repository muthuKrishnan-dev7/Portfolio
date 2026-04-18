import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { FaPhone } from "react-icons/fa6";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { useState } from "react";

export default function Contact() {
  let [msg, setmsg] = useState({
    Name: "",
    Email: "",
    Subject: "",
    Message: "",
  });

  const handleChange = (e) => {
    setmsg({
      ...msg,
      [e.target.name]: e.target.value,
    });
  };

  const Whatsapp = () => {
    const phoneNumber = "917418601571";
    const Fullmsg = "Whatsapp Message";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(Fullmsg)}`;
    window.open(url, "_blank");
  };

  const Sendmsg = (e) => {
    e.preventDefault();
    if (msg.Name != "" && msg.Email != "" && msg.Subject != "") {
      const phoneNumber = "917418601571";
      const fullMsg = `Name: ${msg.Name}
    Email: ${msg.Email}
    Subject: ${msg.Subject}
    Message: ${msg.Message}`;
      const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(fullMsg)}`;
      window.open(url, "_blank");
    } else {
      alert("Please fill the details before send a Message !");
    }
  };

  return (
    <div className="Contactpage scroll-section" id="Contact">
      <div>
        <div className="contact1">
          <h5>
            GET IN <br /> <span>TOUCH</span>
          </h5>
          <p className="titcnt flexbox">
            <span></span>CONTACT
          </p>

          <div className="flexbox">
            <span className="flexbox">
              <MdEmail />
            </span>
            <p>
              <span>Email</span> <br /> muthukrishnanm827 <br /> gmail.com
            </p>
          </div>

          <div className="flexbox">
            <span className="flexbox">
              <FaPhone />
            </span>
            <p>
              <span>PHONE</span> <br />
              +91 7418601571
            </p>
          </div>

          <div className="flexbox">
            <span className="flexbox">
              <IoLocationSharp />
            </span>
            <p>
              <span>LOCATION</span> <br />
              Tamil Nadu, India
            </p>
          </div>

          <div className="flexbox">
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

        <div className="contact2">
          <form onSubmit={Sendmsg}>
            <div className="cntway row">
              <div className="col-12 col-md-6">
                <label>YOUR NAME</label> <br />
                <input
                  type="text"
                  name="Name"
                  value={msg.Name}
                  onChange={handleChange}
                  placeholder="Krishna"
                />
              </div>

              <div className="col-12 col-md-6">
                <label>EMAIL</label> <br />
                <input
                  type="email"
                  name="Email"
                  value={msg.Email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12">
                <label>Subject</label> <br />
                <input
                  type="text"
                  name="Subject"
                  value={msg.Subject}
                  onChange={handleChange}
                  placeholder="Subject"
                />
              </div>
              <div className="col-12">
                <label>MESSAGE</label> <br />
                <textarea
                  rows={5}
                  name="Message"
                  value={msg.Message}
                  onChange={handleChange}
                  placeholder="Type your message..."
                />
              </div>
            </div>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

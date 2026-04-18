import "../Styles/App.css";
import "../Styles/Responsive.css";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Skill from "./Skills";
import Project from "./Project";
import Contact from "./Contact";

function App() {
  return (
    <div className="portfoliobody">
      <Navbar />
      <Home />
      <About />
      <Skill />
      <Project />
      <Contact />
    </div>
  );
}

export default App;

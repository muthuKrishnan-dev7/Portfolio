import "../Styles/App.css";
import "../Styles/Responsive.css";
import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";

function App() {
  return (
    <div className="portfoliobody">
      <Navbar />
      <Home />
      <About />
    </div>
  );
}

export default App;

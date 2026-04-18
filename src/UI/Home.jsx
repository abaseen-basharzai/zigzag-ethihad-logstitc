import { HashLink } from "react-router-hash-link";
import Service from "../pages/Service";
import About from "../pages/About";
import Contact from "../pages/Contact";

function Home() {
  return (
    <div>
      <Service />
      <About />
      <Contact />
    </div>
  );
}

export default Home;

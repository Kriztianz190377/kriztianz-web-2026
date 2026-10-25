import { useEffect, useState } from "react";
import { Navbar } from "./components/navbar/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/projects/Projects";
import { Contact } from "./components/Contact";
import Footer from "./components/Footer";
import Socials from "./components/Socials";

function App() {

 const [lightMode, setLightMode] = useState(false);

  useEffect(() => {

    if (lightMode) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }

  }, [lightMode]);

  const toggleTheme = () => {
    setLightMode(!lightMode);
  };


  return (
    <div >
      <Navbar toggleTheme={toggleTheme} />
      <Hero />
      <Socials />
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
import { useEffect, useState } from "react";

import "./App.css";

import Background from "./components/Background/Background";
import Loader from "./components/Loader/Loader";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import TechStack from "./components/Techstack/Techstack";
import ForexJourney from "./components/ForexJourney/ForexJourney";
import Contact from "./components/Contact/Contact";
// import Project from "./components/Project/Project";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false);

    }, 3500);

    return () => clearTimeout(timer);

  }, []);

  return (

    <div className="app">

      <Background />

      {loading && <Loader />}

      {!loading && (
        <>
          <Navbar />
          <Hero />
          <TechStack />
          <About />
          {/* <Project /> */}
          <ForexJourney />
          <Contact />
        </>
      )}

    </div>

  );

}

export default App;
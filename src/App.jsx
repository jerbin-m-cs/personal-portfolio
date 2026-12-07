
import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Certificates from "./components/Certificates";

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Experience = lazy(() => import("./components/Experience"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));
import Achievements from "./components/Achievements";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <Suspense fallback={<div className="section-loader">Loading...</div>}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
<Certificates />
<Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;

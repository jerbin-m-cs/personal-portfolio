
import HeroScene from "../three/HeroScene";
import personal from "../data/personal";

function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

        <div className="hero-label">
          <span className="status-dot"></span>
          AVAILABLE FOR CREATIVE OPPORTUNITIES
        </div>

        <h1>
          {personal.tagline.split(" BEYOND ")[0]}
          <br />
          <span>BEYOND LIMITS.</span>
        </h1>

        <h2>
          Hi, I'm <span>{personal.name}</span>
        </h2>

        <p>
          {personal.role}. {personal.description}
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a href={personal.social.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      </div>

      <div className="hero-visual">
        <HeroScene />
        <div className="orb-caption">
          <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;01 / ENTER MY WORLD &nbsp;&nbsp;&nbsp;&nbsp;
          DREAM. CREATE. INNOVATE. </span>
        </div>
      </div>

      <div className="hero-scroll">
        SCROLL TO EXPLORE ↓
      </div>

    </section>
  );
}

export default Hero;

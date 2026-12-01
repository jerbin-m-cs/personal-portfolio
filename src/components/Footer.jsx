
import personal from "../data/personal";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#home" className="j-logo" aria-label="Back to home">
  <span className="j-logo-letter">J</span>
  <span className="j-logo-accent"></span>
</a>

        <p>Creating beyond limits. Building what's next.</p>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </span>

        <div className="footer-socials">
          <a href={personal.social.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

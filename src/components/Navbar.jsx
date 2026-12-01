
import personal from "../data/personal";

function Navbar() {
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
    { name: "Experience", href: "#experience" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        J<span>.</span>
      </a>

      <div className="nav-links">
        {links.map((link) => (
          <a key={link.name} href={link.href}>
            {link.name}
          </a>
        ))}
      </div>

      <a href={`mailto:${personal.email}`} className="nav-contact">
        Let's Talk ↗
      </a>
    </nav>
  );
}

export default Navbar;

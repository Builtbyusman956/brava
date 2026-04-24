import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Button from "./Button";

const navLinks = [
  { label: "Rooms", href: "#rooms" },
  { label: "Dining", href: "#restaurant" },
  { label: "Spa", href: "#spa" },
  { label: "Photoshoot", href: "#photoshoot" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveLink(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark shadow-lg shadow-black/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col leading-none cursor-pointer"
        >
          <span className="font-playfair text-2xl font-black text-white tracking-widest uppercase">
            Brava
          </span>
          <span className="font-inter text-[10px] text-gold tracking-[0.3em] uppercase">
            Hotel & Spa
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className={`font-inter text-sm tracking-widest uppercase transition-colors duration-300 ${
                  activeLink === link.href
                    ? "text-gold"
                    : "text-white/80 hover:text-gold"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavClick("#contact")}
          >
            Book Now
          </Button>
        </div>

        <button
          className="md:hidden text-white hover:text-gold transition-colors duration-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-dark border-t border-white/10 px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={`font-inter text-sm tracking-widest uppercase text-left transition-colors duration-300 ${
                activeLink === link.href
                  ? "text-gold"
                  : "text-white/80 hover:text-gold"
              }`}
            >
              {link.label}
            </button>
          ))}
          <Button
            variant="primary"
            size="md"
            onClick={() => handleNavClick("#contact")}
            className="mt-2 w-full"
          >
            Book Now
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
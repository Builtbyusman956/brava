import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const footerLinks = [
  {
    heading: "Explore",
    links: [
      { label: "Rooms & Suites", href: "#rooms" },
      { label: "Restaurant", href: "#restaurant" },
      { label: "Spa & Wellness", href: "#spa" },
      { label: "Gallery", href: "#gallery" },
    ],
  },
  {
    heading: "Visit Us",
    links: [
      { label: "About Brava", href: "#" },
      { label: "Book a Stay", href: "#contact" },
      { label: "Book a Treatment", href: "#spa" },
      { label: "Private Events", href: "#contact" },
    ],
  },
];

const socials = [
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
];

const Footer = () => {
  const handleNavClick = (href) => {
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-dark text-white">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-5">
          <div>
            <h2 className="font-playfair text-3xl font-black tracking-widest uppercase text-white">
              Brava
            </h2>
            <p className="font-inter text-[10px] text-gold tracking-[0.3em] uppercase mt-1">
              Hotel & Spa
            </p>
          </div>
          <p className="font-inter text-sm text-white/60 leading-relaxed">
            A luxury boutique experience in the heart of Ibadan. Where bold
            design meets warm Nigerian hospitality.
          </p>
          <div className="flex items-center gap-4 mt-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold hover:text-gold transition-all duration-300"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
        {footerLinks.map((col) => (
          <div key={col.heading} className="flex flex-col gap-4">
            <h4 className="font-inter text-xs tracking-[0.25em] uppercase text-gold font-semibold">
              {col.heading}
            </h4>
            <ul className="flex flex-col gap-3 list-none m-0 p-0">
              {col.links.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="bg-transparent border-none outline-none font-inter text-sm text-white/60 hover:text-white transition-colors duration-300 text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col gap-4">
          <h4 className="font-inter text-xs tracking-[0.25em] uppercase text-gold font-semibold">
            Contact
          </h4>
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            <li className="flex items-start gap-3">
              <FiMapPin size={15} className="text-gold mt-0.5 shrink-0" />
              <span className="font-inter text-sm text-white/60 leading-relaxed">
                Brava Hotel, Ibadan,<br />Oyo State, Nigeria
              </span>
            </li>
            <li className="flex items-center gap-3">
              <FiPhone size={15} className="text-gold shrink-0" />
              <a
                href="tel:+2340000000000"
                className="font-inter text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                +234 000 000 0000
              </a>
            </li>
            <li className="flex items-center gap-3">
              <FiMail size={15} className="text-gold shrink-0" />
              <a
                href="mailto:hello@bravahotel.com"
                className="font-inter text-sm text-white/60 hover:text-white transition-colors duration-300"
              >
                hello@bravahotel.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-inter text-xs text-white/40 tracking-wide">
            © {new Date().getFullYear()} Brava Hotel & Spa. All rights reserved.
          </p>
          <p className="font-inter text-xs text-white/40 tracking-wide">
            Designed & Built by{" "}
            <span className="text-gold hover:text-yellow-400 transition-colors duration-300 cursor-pointer">
              Your Name
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
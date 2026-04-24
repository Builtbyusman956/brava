import { useState, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import Button from "../common/Button";

// Unsplash hero image - luxury hotel lobby/interior
const heroImage = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const scrollToRooms = () => {
    const el = document.getElementById("rooms");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Brava Hotel Luxury Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-dark" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        {/* Top Badge */}
        <div
          className={`flex items-center gap-2 mb-6 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={12} className="text-gold" />
            ))}
          </div>
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-white/80">
            Luxury Boutique Hotel
          </span>
        </div>

        {/* Main Headline */}
        <h1
          className={`font-playfair text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-wider mb-6 transition-all duration-1000 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Experience
          <span className="block text-gold italic normal-case font-light">
            Bold Luxury
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className={`font-inter text-lg md:text-xl text-white/70 max-w-2xl mb-10 leading-relaxed transition-all duration-1000 delay-400 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          A sanctuary of sophistication in the heart of Ibadan. Where contemporary 
          design meets authentic Nigerian warmth.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-600 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Button variant="primary" size="lg" onClick={() => {
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}>
            Book Your Stay
          </Button>
          <Button variant="outline" size="lg" onClick={scrollToRooms}>
            Explore Rooms
          </Button>
        </div>

        {/* Location Tag */}
        <div
          className={`absolute bottom-32 left-6 md:left-12 flex items-center gap-3 transition-all duration-1000 delay-800 ${
            loaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
          }`}
        >
          <div className="w-12 h-px bg-gold" />
          <span className="font-inter text-xs tracking-[0.2em] uppercase text-white/60">
            Ibadan, Nigeria
          </span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToRooms}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-gold transition-all duration-1000 delay-1000 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Scroll down"
      >
        <span className="font-inter text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <FiChevronDown size={20} className="animate-bounce" />
      </button>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-6 md:right-12 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden md:block" />
      <div className="absolute bottom-1/4 right-6 md:right-12 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden md:block" />
    </section>
  );
};

export default HeroSection;
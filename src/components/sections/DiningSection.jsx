import { useState } from "react";
import { FiClock, FiMapPin, FiMusic } from "react-icons/fi";
import Button from "../common/Button";

const diningVenues = [
  {
    id: "brava-restaurant",
    name: "Brava Restaurant",
    tagline: "Fine Dining",
    description: "An elegant culinary journey featuring contemporary Nigerian cuisine with international influences. Our executive chef crafts seasonal menus using locally-sourced ingredients.",
    hours: "7:00 AM - 11:00 PM",
    location: "Ground Floor",
    cuisine: "Contemporary Nigerian & International",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    features: ["Breakfast Buffet", "À La Carte Lunch", "Fine Dining Dinner", "Private Dining Room"],
  },
  {
    id: "orbit-bar",
    name: "Orbit RestoBar",
    tagline: "Cocktails & Vibes",
    description: "The heartbeat of Brava Hotel. Craft cocktails, live music, and an electric atmosphere. Perfect for evening drinks, birthday celebrations, and social gatherings.",
    hours: "4:00 PM - 2:00 AM",
    location: "Rooftop",
    cuisine: "Tapas & Bar Bites",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
    features: ["Signature Cocktails", "Live DJ Fridays", "Birthday Packages", "Shisha Available"],
  },
];

const menuHighlights = [
  { category: "Starters", items: ["Grilled Tiger Prawns", "Suya-Spiced Calamari", "Truffle Arancini"] },
  { category: "Mains", items: ["Oven-Roasted Lamb Rack", "Jollof Risotto", "Grilled Sea Bass"] },
  { category: "Desserts", items: ["Chocolate Fondant", "Mango Sticky Rice", "Cheese Selection"] },
  { category: "Signatures", items: ["Brava Seafood Platter", "24hr Braised Short Rib", "Chef's Tasting Menu"] },
];

const DiningSection = () => {
  const [activeVenue, setActiveVenue] = useState(0);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="restaurant" className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
            Culinary Excellence
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-wider mb-6">
            Dine & <span className="text-gold italic normal-case font-light">Unwind</span>
          </h2>
          <p className="font-inter text-white/60 max-w-2xl mx-auto leading-relaxed">
            From sunrise breakfast to late-night cocktails, experience exceptional 
            flavors at our signature venues.
          </p>
        </div>

        {/* Venue Selector */}
        <div className="flex justify-center gap-4 mb-12">
          {diningVenues.map((venue, index) => (
            <button
              key={venue.id}
              onClick={() => setActiveVenue(index)}
              className={`px-6 py-3 font-inter text-sm tracking-widest uppercase transition-all ${
                activeVenue === index
                  ? "bg-gold text-dark"
                  : "bg-white/5 text-white/60 hover:text-white border border-white/10"
              }`}
            >
              {venue.name}
            </button>
          ))}
        </div>

        {/* Active Venue Display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={diningVenues[activeVenue].image} 
              alt={diningVenues[activeVenue].name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-inter text-xs text-gold tracking-widest uppercase mb-2">
              {diningVenues[activeVenue].tagline}
            </span>
            <h3 className="font-playfair text-3xl text-white mb-4">{diningVenues[activeVenue].name}</h3>
            <p className="font-inter text-white/60 leading-relaxed mb-6">
              {diningVenues[activeVenue].description}
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-white/60 font-inter text-sm">
                <FiClock size={16} className="text-gold" />
                {diningVenues[activeVenue].hours}
              </div>
              <div className="flex items-center gap-3 text-white/60 font-inter text-sm">
                <FiMapPin size={16} className="text-gold" />
                {diningVenues[activeVenue].location}
              </div>
              <div className="flex items-center gap-3 text-white/60 font-inter text-sm">
                <FiMusic size={16} className="text-gold" />
                {diningVenues[activeVenue].cuisine}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {diningVenues[activeVenue].features.map((feature) => (
                <span key={feature} className="font-inter text-xs text-white/60 border border-white/10 px-3 py-1">
                  {feature}
                </span>
              ))}
            </div>

            <Button variant="primary" size="md" onClick={scrollToContact}>
              Reserve Table
            </Button>
          </div>
        </div>

        {/* Menu Highlights */}
        <div className="border-t border-white/10 pt-16">
          <h3 className="font-playfair text-2xl text-white text-center mb-8">Brava Restaurant Highlights</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {menuHighlights.map((section) => (
              <div key={section.category} className="text-center">
                <h4 className="font-playfair text-lg text-gold mb-4">{section.category}</h4>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="font-inter text-sm text-white/60">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Orbit Bar Birthday Reminder */}
        <div className="mt-16 bg-gold/10 border border-gold/30 p-8 text-center">
          <h4 className="font-playfair text-2xl text-white mb-2">Celebrate at Orbit Bar</h4>
          <p className="font-inter text-white/60 mb-4">
            Birthday table packages available with decorations, cocktails, and special service.
          </p>
          <Button variant="outline" size="sm" onClick={scrollToContact}>
            Book Birthday Table
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
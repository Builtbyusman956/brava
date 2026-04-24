import { useState } from "react";
import { FiClock, FiHeart, FiDroplet, FiSun, FiZap } from "react-icons/fi";
import Button from "../common/Button";

const spaServices = [
  {
    category: "Massages",
    icon: FiHeart,
    treatments: [
      { name: "Swedish Massage", duration: "60 min", price: "₦25,000" },
      { name: "Deep Tissue Massage", duration: "60 min", price: "₦30,000" },
      { name: "Hot Stone Therapy", duration: "90 min", price: "₦45,000" },
      { name: "Couples Massage", duration: "60 min", price: "₦50,000" },
    ]
  },
  {
    category: "Facials & Skin",
    icon: FiSun,
    treatments: [
      { name: "Classic Facial", duration: "45 min", price: "₦20,000" },
      { name: "Anti-Aging Treatment", duration: "60 min", price: "₦35,000" },
      { name: "Brightening Facial", duration: "60 min", price: "₦30,000" },
    ]
  },
  {
    category: "Body Treatments",
    icon: FiDroplet,
    treatments: [
      { name: "Body Scrub", duration: "45 min", price: "₦22,000" },
      { name: "Body Wrap", duration: "60 min", price: "₦28,000" },
      { name: "Cellulite Treatment", duration: "60 min", price: "₦35,000" },
    ]
  },
  {
    category: "Waxing & Nails",
    icon: FiZap,
    treatments: [
      { name: "Full Body Wax", duration: "90 min", price: "₦25,000" },
      { name: "Manicure", duration: "30 min", price: "₦8,000" },
      { name: "Pedicure", duration: "45 min", price: "₦10,000" },
      { name: "Gel Polish", duration: "45 min", price: "₦12,000" },
    ]
  },
];

const spaImage = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80";
const steamImage = "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80";

const SpaSection = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="spa" className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
              Wellness & Rejuvenation
            </span>
            <h2 className="font-playfair text-4xl md:text-5xl font-black text-white uppercase tracking-wider mb-6">
              Oriki <span className="text-gold italic normal-case font-light">Spa</span>
            </h2>
            <p className="font-inter text-white/60 leading-relaxed mb-6">
              Discover tranquility at Oriki Spa, where ancient healing traditions meet 
              modern luxury. Our expert therapists provide personalized treatments 
              designed to restore balance to your body and mind.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="font-inter text-xs text-gold border border-gold/30 px-3 py-1">Steam Room</span>
              <span className="font-inter text-xs text-gold border border-gold/30 px-3 py-1">Private Suites</span>
              <span className="font-inter text-xs text-gold border border-gold/30 px-3 py-1">Premium Products</span>
            </div>
            <Button variant="primary" size="md" onClick={scrollToContact}>
              Book Treatment
            </Button>
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={spaImage} 
              alt="Oriki Spa Interior"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Services Menu */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl text-white text-center mb-8">Treatment Menu</h3>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {spaServices.map((service, index) => (
              <button
                key={service.category}
                onClick={() => setActiveCategory(index)}
                className={`flex items-center gap-2 px-4 py-2 font-inter text-xs tracking-wider uppercase transition-all ${
                  activeCategory === index
                    ? "bg-gold text-dark"
                    : "bg-white/5 text-white/60 hover:text-white border border-white/10"
                }`}
              >
                <service.icon size={14} />
                {service.category}
              </button>
            ))}
          </div>

          {/* Active Category Treatments */}
          <div className="bg-white/5 border border-white/10 p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {spaServices[activeCategory].treatments.map((treatment) => (
                <div key={treatment.name} className="flex justify-between items-center py-4 border-b border-white/10 last:border-0">
                  <div>
                    <h4 className="font-playfair text-lg text-white mb-1">{treatment.name}</h4>
                    <div className="flex items-center gap-2 text-white/40 font-inter text-xs">
                      <FiClock size={12} />
                      {treatment.duration}
                    </div>
                  </div>
                  <span className="font-playfair text-gold text-lg">{treatment.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Steam Room Feature */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="aspect-video overflow-hidden order-2 md:order-1">
            <img 
              src={steamImage} 
              alt="Steam Room"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="order-1 md:order-2">
            <h3 className="font-playfair text-2xl text-white mb-4">Steam Room & Relaxation</h3>
            <p className="font-inter text-white/60 leading-relaxed mb-6">
              Complete your spa experience with our therapeutic steam room. 
              Open daily for hotel guests and spa clients. Perfect for detoxification 
              and relaxation before or after your treatment.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2 font-inter text-sm text-white/70">
                <span className="text-gold">•</span> Complimentary with any 60+ min treatment
              </li>
              <li className="flex items-center gap-2 font-inter text-sm text-white/70">
                <span className="text-gold">•</span> Standalone access: ₦10,000
              </li>
              <li className="flex items-center gap-2 font-inter text-sm text-white/70">
                <span className="text-gold">•</span> Hotel guests: 50% discount
              </li>
            </ul>
          </div>
        </div>

        {/* Spa Packages */}
        <div className="mt-16 border-t border-white/10 pt-16">
          <h3 className="font-playfair text-2xl text-white text-center mb-8">Spa Packages</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <h4 className="font-playfair text-xl text-white mb-2">Half Day Escape</h4>
              <p className="font-inter text-gold text-2xl mb-4">₦75,000</p>
              <ul className="font-inter text-sm text-white/60 space-y-2 mb-6">
                <li>60 min Massage</li>
                <li>45 min Facial</li>
                <li>Steam Room Access</li>
                <li>Herbal Tea & Snacks</li>
              </ul>
              <Button variant="outline" size="sm" className="w-full" onClick={scrollToContact}>Book Package</Button>
            </div>
            <div className="bg-white/5 border border-gold p-6 text-center relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-dark px-4 py-1 font-inter text-xs font-bold tracking-widest uppercase">Popular</span>
              <h4 className="font-playfair text-xl text-white mb-2">Full Day Indulgence</h4>
              <p className="font-inter text-gold text-2xl mb-4">₦120,000</p>
              <ul className="font-inter text-sm text-white/60 space-y-2 mb-6">
                <li>90 min Hot Stone Massage</li>
                <li>60 min Facial</li>
                <li>Body Scrub</li>
                <li>Manicure & Pedicure</li>
                <li>Lunch at Orbit Bar</li>
              </ul>
              <Button variant="primary" size="sm" className="w-full" onClick={scrollToContact}>Book Package</Button>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 text-center">
              <h4 className="font-playfair text-xl text-white mb-2">Couples Retreat</h4>
              <p className="font-inter text-gold text-2xl mb-4">₦150,000</p>
              <ul className="font-inter text-sm text-white/60 space-y-2 mb-6">
                <li>Couples Massage (60 min)</li>
                <li>Private Steam Room</li>
                <li>Side-by-side Facials</li>
                <li>Champagne & Chocolate</li>
              </ul>
              <Button variant="outline" size="sm" className="w-full" onClick={scrollToContact}>Book Package</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaSection;
import { useState } from "react";
import { FiCamera, FiClock, FiUsers, FiSun, FiCheck, FiSmartphone, FiVideo } from "react-icons/fi";
import Button from "../common/Button";

// Unsplash placeholder images for photoshoot locations
const locationImages = {
  reception: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  hallway: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80",
  room: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
  poolside: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=600&q=80",
  bar: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
  spa: "https://images.unsplash.com/photo-1540555700478-4be289fbec3c?w=600&q=80",
  parking: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&q=80",
  exterior: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
};

const contentCreatorPackages = [
  {
    id: "cc-small",
    name: "Small Package",
    price: "₦25,000",
    priceNote: "min spend per person",
    duration: "30 min",
    locations: ["Orbit", "Poolside", "Brava Exteriors"],
    equipment: "Phone & Digital Camera",
    ideal: "Quick content, social media posts",
    image: locationImages.bar,
  },
  {
    id: "cc-medium",
    name: "Medium Package",
    price: "₦40,000",
    priceNote: "one photographer + two models",
    duration: "1 hour",
    locations: ["Orbit", "Poolside", "Brava Exteriors"],
    equipment: "Phone & Digital Camera",
    ideal: "Collaborative shoots, influencer content",
    image: locationImages.poolside,
  },
  {
    id: "cc-large",
    name: "Large Package",
    price: "₦65,000",
    priceNote: "one model + one photographer",
    duration: "2 hours",
    locations: ["Private hotel room", "Orbit", "Poolside", "Exteriors", "VIP Lounge"],
    equipment: "Phone & Digital Camera",
    ideal: "Full outfit changes, detailed content",
    popular: true,
    image: locationImages.room,
  },
];

const professionalPackages = [
  {
    id: "pro-small",
    name: "Small Package",
    price: "₦100,000",
    duration: "2 hours",
    people: "Up to 6 people",
    includes: [
      "Access to 3 shoot locations",
      "Professional lighting setup",
      "Changing room access",
      "Complimentary refreshments",
      "High-speed WiFi",
    ],
    ideal: "Social media content, personal branding",
    image: locationImages.exterior,
  },
  {
    id: "pro-medium",
    name: "Medium Package",
    price: "₦150,000",
    duration: "2 hours",
    people: "7-15 people",
    includes: [
      "Access to all hotel locations",
      "Professional lighting equipment",
      "Dedicated changing suite",
      "Assistant on standby",
      "Tea & coffee service",
      "Priority booking",
    ],
    ideal: "Lookbooks, product shoots, corporate headshots",
    popular: true,
    image: locationImages.reception,
  },
  {
    id: "pro-large",
    name: "Large Package",
    price: "₦250,000",
    duration: "2 hours",
    people: "16-20 people",
    includes: [
      "Exclusive venue access",
      "Full equipment suite",
      "Presidential suite as green room",
      "Catering for team (up to 10)",
      "Dedicated coordinator",
      "Multiple outfit changes allowed",
    ],
    ideal: "Commercial campaigns, film productions",
    image: locationImages.hallway,
  },
  {
    id: "pro-unlimited",
    name: "Unlimited Package",
    price: "Price on request",
    duration: "Custom",
    people: "20+ people",
    includes: [
      "Full venue exclusivity",
      "Complete production support",
      "Overnight accommodation included",
      "Custom catering",
      "Technical equipment rental",
      "Dedicated project manager",
    ],
    ideal: "Major campaigns, film productions, events",
    image: locationImages.spa,
  },
];

const locations = [
  { name: "Beautiful Reception", description: "Dramatic marble architecture", bestFor: "Fashion, Editorial", image: locationImages.reception },
  { name: "Elegant Hallways", description: "Sophisticated corridor aesthetics", bestFor: "Lifestyle, Luxury", image: locationImages.hallway },
  { name: "Luxurious Rooms", description: "Premium interior backdrops", bestFor: "Hospitality, Product", image: locationImages.room },
  { name: "Poolside Lounge", description: "Contemporary tropical aesthetic", bestFor: "Resort wear, Swimwear", image: locationImages.poolside },
  { name: "Orbit RestoBar", description: "Vibrant bar atmosphere", bestFor: "Lifestyle, Social", image: locationImages.bar },
  { name: "Spa Exterior", description: "Serene wellness setting", bestFor: "Wellness, Beauty", image: locationImages.spa },
  { name: "Secure Car Park", description: "Urban industrial backdrop", bestFor: "Automotive, Streetwear", image: locationImages.parking },
  { name: "Exterior Foyer", description: "Grand entrance architecture", bestFor: "Editorial, Luxury", image: locationImages.exterior },
];

const PhotoshootSection = () => {
  const [activeTab, setActiveTab] = useState("content");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="photoshoot" className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
            Visual Storytelling
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-wider mb-6">
            Brava <span className="text-gold italic normal-case font-light">Photoshoot</span>
          </h2>
          <p className="font-inter text-white/60 max-w-3xl mx-auto leading-relaxed text-lg">
            Professional-grade spaces for creators. From quick phone content to full production campaigns.
          </p>
        </div>

        {/* Package Type Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("content")}
            className={`flex items-center gap-2 px-6 py-3 font-inter text-sm tracking-widest uppercase transition-all ${
              activeTab === "content" 
                ? "bg-gold text-dark" 
                : "bg-white/5 text-white/60 hover:text-white border border-white/10"
            }`}
          >
            <FiSmartphone size={16} />
            Content Creator
          </button>
          <button
            onClick={() => setActiveTab("professional")}
            className={`flex items-center gap-2 px-6 py-3 font-inter text-sm tracking-widest uppercase transition-all ${
              activeTab === "professional" 
                ? "bg-gold text-dark" 
                : "bg-white/5 text-white/60 hover:text-white border border-white/10"
            }`}
          >
            <FiVideo size={16} />
            Professional Camera
          </button>
        </div>

        {/* Content Creator Packages */}
        {activeTab === "content" && (
          <div className="mb-16">
            <div className="bg-gold/10 border border-gold/30 p-4 mb-8 text-center">
              <p className="font-inter text-sm text-white/80">
                <span className="text-gold font-bold">Note:</span> All photos must be taken as model arrives. 
                Multiple outfits, wigs, makeup tools not permitted. No LED lights or full-size tripods allowed.
                Please tag @orbit_restobar in posted content.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {contentCreatorPackages.map((pkg) => (
                <div key={pkg.id} className={`bg-white/5 border ${pkg.popular ? 'border-gold' : 'border-white/10'} overflow-hidden relative ${pkg.popular ? 'scale-105' : ''}`}>
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={pkg.image} 
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {pkg.popular && (
                    <div className="absolute top-4 right-4 bg-gold text-dark px-4 py-1 font-inter text-xs font-bold tracking-widest uppercase">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <FiSmartphone className="text-gold" />
                      <span className="font-inter text-xs text-white/40 tracking-wider uppercase">Phone & Digital Camera</span>
                    </div>

                    <h3 className="font-playfair text-2xl text-white mb-1">{pkg.name}</h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="font-playfair text-3xl text-gold">{pkg.price}</span>
                    </div>
                    <p className="font-inter text-xs text-white/40 mb-4">{pkg.priceNote}</p>

                    <div className="flex items-center gap-2 mb-4 text-white/60 font-inter text-sm">
                      <FiClock size={14} className="text-gold" />
                      {pkg.duration}
                    </div>

                    <div className="mb-4">
                      <span className="font-inter text-xs text-white/40 uppercase tracking-wider">Locations:</span>
                      <p className="font-inter text-sm text-white/70 mt-1">{pkg.locations.join(" • ")}</p>
                    </div>

                    <div className="mb-6 pt-4 border-t border-white/10">
                      <span className="font-inter text-xs text-white/40 uppercase tracking-wider">Ideal for:</span>
                      <p className="font-inter text-sm text-white/60 mt-1">{pkg.ideal}</p>
                    </div>

                    <Button variant={pkg.popular ? "primary" : "outline"} size="sm" className="w-full" onClick={() => setSelectedPackage(pkg)}>
                      Book Package
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="bg-white/5 border border-white/10 p-4 flex justify-between items-center">
                <span className="font-inter text-sm text-white/80">Extra Model</span>
                <span className="font-playfair text-gold">₦30,000</span>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 flex justify-between items-center">
                <span className="font-inter text-sm text-white/80">Extra Crew Member</span>
                <span className="font-playfair text-gold">₦10,000 <span className="text-xs text-white/40">/person</span></span>
              </div>
            </div>
          </div>
        )}

        {/* Professional Camera Packages */}
        {activeTab === "professional" && (
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {professionalPackages.map((pkg) => (
                <div key={pkg.id} className={`bg-white/5 border ${pkg.popular ? 'border-gold' : 'border-white/10'} overflow-hidden flex flex-col relative ${pkg.popular ? 'scale-105' : ''}`}>
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={pkg.image} 
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {pkg.popular && (
                    <div className="absolute top-4 right-4 bg-gold text-dark px-4 py-1 font-inter text-xs font-bold tracking-widest uppercase">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-4">
                      <FiCamera className="text-gold" />
                      <span className="font-inter text-xs text-white/40 tracking-wider uppercase">Professional</span>
                    </div>

                    <h3 className="font-playfair text-xl text-white mb-1">{pkg.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="font-playfair text-2xl text-gold">{pkg.price}</span>
                    </div>

                    <div className="space-y-2 mb-4 text-white/60 font-inter text-sm">
                      <div className="flex items-center gap-2">
                        <FiClock size={14} className="text-gold" />
                        {pkg.duration}
                      </div>
                      <div className="flex items-center gap-2">
                        <FiUsers size={14} className="text-gold" />
                        {pkg.people}
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6 flex-grow">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2 font-inter text-xs text-white/70">
                          <FiCheck size={12} className="text-gold mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mb-6 pt-4 border-t border-white/10">
                      <span className="font-inter text-xs text-white/40 uppercase tracking-wider">Ideal for:</span>
                      <p className="font-inter text-xs text-white/60 mt-1">{pkg.ideal}</p>
                    </div>

                    <Button variant={pkg.popular ? "primary" : "outline"} size="sm" className="w-full" onClick={() => setSelectedPackage(pkg)}>
                      {pkg.id === "pro-unlimited" ? "Request Quote" : "Book Package"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locations Grid */}
        <div className="mb-16">
          <h3 className="font-playfair text-2xl text-white text-center mb-8">Signature Locations</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {locations.map((loc) => (
              <div key={loc.name} className="group relative overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={loc.image} 
                    alt={loc.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="font-playfair text-sm text-white mb-1">{loc.name}</h4>
                  <p className="font-inter text-xs text-white/60 mb-1 line-clamp-1">{loc.description}</p>
                  <span className="font-inter text-[10px] text-gold tracking-wider uppercase">{loc.bestFor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rules & Guidelines */}
        <div className="bg-white/5 border border-white/10 p-6 mb-16">
          <h4 className="font-playfair text-lg text-white mb-4">Photography Guidelines</h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 font-inter text-sm text-white/60">
            <li className="flex items-start gap-2"><span className="text-gold">•</span>All sessions must be booked in advance; walk-ins subject to availability</li>
            <li className="flex items-start gap-2"><span className="text-gold">•</span>Guests must follow hotel rules and keep noise levels low</li>
            <li className="flex items-start gap-2"><span className="text-gold">•</span>Photography only in approved areas; blocking entrances prohibited</li>
            <li className="flex items-start gap-2"><span className="text-gold">•</span>Sessions must stay within allotted time; extensions at extra cost</li>
            <li className="flex items-start gap-2"><span className="text-gold">•</span>Photography must not disturb hotel guests</li>
            <li className="flex items-start gap-2"><span className="text-gold">•</span>Large flash and professional equipment require special permission</li>
          </ul>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <p className="font-inter text-white/60 mb-6">Questions about our photography packages?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={scrollToContact}>
              Book a Session
            </Button>
            <Button variant="outline" size="lg" onClick={scrollToContact}>
              Request Custom Quote
            </Button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80" onClick={() => setSelectedPackage(null)}>
          <div className="bg-dark border border-gold/30 max-w-lg w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedPackage(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-gold"
            >
              ✕
            </button>
            <h3 className="font-playfair text-2xl text-white mb-2">Book {selectedPackage.name}</h3>
            <p className="font-inter text-gold text-sm tracking-widest uppercase mb-4">
              {selectedPackage.duration} • {selectedPackage.price}
            </p>
            <p className="font-inter text-white/60 mb-6">
              Complete your booking request and our team will confirm availability within 24 hours.
            </p>
            <div className="flex gap-4">
              <Button variant="primary" className="flex-1" onClick={scrollToContact}>Continue to Booking</Button>
              <Button variant="outline" onClick={() => setSelectedPackage(null)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoshootSection;
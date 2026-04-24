import { useState } from "react";
import { FiUsers, FiMaximize, FiWifi, FiCoffee, FiDroplet, FiMusic } from "react-icons/fi";
import { FaStar, FaBirthdayCake } from "react-icons/fa";
import Button from "../common/Button";

// Unsplash placeholder images for rooms
const roomImages = {
  presidential: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  executiveTerrace: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  executive: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
  premium: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
  deluxe: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
  standard: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
};

const rooms = [
  {
    id: "presidential",
    name: "Presidential Suite",
    tagline: "The Pinnacle of Luxury",
    description: "Our most prestigious offering featuring a master bedroom, private lounge, dining area for 8, and panoramic city views. Includes personal butler service.",
    price: "₦300,000",
    perNight: true,
    size: "120 sqm",
    guests: 4,
    image: roomImages.presidential,
    features: ["King Bed", "City View", "Butler Service", "Dining Area"],
    highlight: true,
  },
  {
    id: "executive-terrace",
    name: "Executive Terrace",
    tagline: "Private Outdoor Living",
    description: "Spacious suite with private terrace, perfect for intimate gatherings. Features separate living area and premium amenities.",
    price: "₦200,000",
    perNight: true,
    size: "85 sqm",
    guests: 3,
    image: roomImages.executiveTerrace,
    features: ["King Bed", "Private Terrace", "Living Area", "Garden View"],
    highlight: true,
  },
  {
    id: "executive",
    name: "Executive Room",
    tagline: "Business & Leisure",
    description: "Designed for discerning travelers with work desk, premium bedding, and enhanced comfort features.",
    price: "₦150,000",
    perNight: true,
    size: "50 sqm",
    guests: 2,
    image: roomImages.executive,
    features: ["King Bed", "Work Desk", "Smart TV", "Mini Bar"],
    highlight: false,
  },
  {
    id: "premium",
    name: "Premium Room",
    tagline: "Elevated Comfort",
    description: "Spacious luxury with modern amenities and thoughtful design elements throughout.",
    price: "₦120,000",
    perNight: true,
    size: "45 sqm",
    guests: 2,
    image: roomImages.premium,
    features: ["Queen Bed", "City View", "Rain Shower", "Workspace"],
    highlight: false,
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    tagline: "Contemporary Essential",
    description: "Elegant comfort with all essential amenities and refined touches.",
    price: "₦115,000",
    perNight: true,
    size: "40 sqm",
    guests: 2,
    image: roomImages.deluxe,
    features: ["Queen Bed", "Garden View", "Work Desk", "Smart TV"],
    highlight: false,
  },
  {
    id: "standard",
    name: "Standard Room",
    tagline: "Comfort & Value",
    description: "Our essential luxury experience with all core amenities for a comfortable stay.",
    price: "₦95,000",
    perNight: true,
    size: "35 sqm",
    guests: 2,
    image: roomImages.standard,
    features: ["Queen Bed", "Garden View", "Rain Shower", "WiFi"],
    highlight: false,
  },
];

const birthdayPackages = [
  {
    id: "birthday-table",
    name: "Birthday Table",
    location: "Orbit Bar",
    price: "₦55,000",
    includes: [
      "Birthday decorations",
      "Birthday cocktails",
      "Staff will sing birthday song",
      "Professional camera ready setting"
    ],
    icon: FaBirthdayCake,
  },
  {
    id: "birthday-room",
    name: "Birthday Room",
    location: "Deluxe Room",
    price: "₦95,000",
    includes: [
      "Deluxe Room accommodation",
      "Birthday decorations",
      "Staff will sing birthday song",
      "Special birthday setup"
    ],
    icon: FiMusic,
  },
];

const RoomCard = ({ room, onSelect }) => {
  return (
    <div className={`group relative bg-white/5 border ${room.highlight ? 'border-gold/50' : 'border-white/10'} hover:border-gold transition-all duration-500 overflow-hidden`}>
      {room.highlight && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-gold text-dark px-3 py-1">
          <FaStar size={10} />
          <span className="font-inter text-xs font-bold tracking-wider uppercase">Premium</span>
        </div>
      )}
      
      <div className="aspect-[4/3] overflow-hidden bg-dark">
        <img 
          src={room.image} 
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-playfair text-2xl text-white mb-1">{room.name}</h3>
            <p className="font-inter text-xs text-gold tracking-widest uppercase">{room.tagline}</p>
          </div>
          <div className="text-right">
            <p className="font-playfair text-xl text-gold">{room.price}</p>
            <p className="font-inter text-xs text-white/40">per night</p>
          </div>
        </div>

        <p className="font-inter text-sm text-white/60 leading-relaxed mb-4 line-clamp-2">
          {room.description}
        </p>

        <div className="flex items-center gap-4 mb-4 text-white/40 text-xs font-inter">
          <span className="flex items-center gap-1">
            <FiMaximize size={14} /> {room.size}
          </span>
          <span className="flex items-center gap-1">
            <FiUsers size={14} /> {room.guests} Guests
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {room.features.map((feature) => (
            <span key={feature} className="font-inter text-[10px] tracking-wider uppercase text-white/60 border border-white/10 px-2 py-1">
              {feature}
            </span>
          ))}
        </div>

        <Button 
          variant={room.highlight ? "primary" : "outline"} 
          size="sm" 
          className="w-full"
          onClick={() => onSelect(room)}
        >
          Book Now
        </Button>
      </div>
    </div>
  );
};

const RoomsSection = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="rooms" className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
            Accommodations
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-wider mb-6">
            Our <span className="text-gold italic normal-case font-light">Rooms</span> & Suites
          </h2>
          <p className="font-inter text-white/60 max-w-2xl mx-auto leading-relaxed">
            Comfort and value in the heart of Ibadan. From essential luxury to presidential opulence.
          </p>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} onSelect={setSelectedRoom} />
          ))}
        </div>

        {/* Birthday Packages */}
        <div className="border-t border-white/10 pt-16 mb-16">
          <div className="text-center mb-12">
            <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
              Celebrate With Us
            </span>
            <h3 className="font-playfair text-3xl md:text-4xl font-black text-white uppercase tracking-wider mb-4">
              Birthday <span className="text-gold italic normal-case font-light">Deals</span>
            </h3>
            <p className="font-inter text-white/60 max-w-xl mx-auto">
              Make your special day unforgettable with our birthday packages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {birthdayPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white/5 border border-gold/30 p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gold text-dark px-4 py-2 font-inter text-sm font-bold">
                  {pkg.price}
                </div>
                <pkg.icon size={32} className="text-gold mb-4" />
                <h4 className="font-playfair text-2xl text-white mb-1">{pkg.name}</h4>
                <p className="font-inter text-xs text-gold tracking-widest uppercase mb-4">{pkg.location}</p>
                <ul className="space-y-2 mb-6">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 font-inter text-sm text-white/70">
                      <span className="text-gold mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full" onClick={scrollToContact}>
                  Book Birthday Package
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities Banner */}
        <div className="border-t border-b border-white/10 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <FiWifi size={24} className="text-gold mb-3" />
              <span className="font-inter text-xs tracking-widest uppercase text-white/80">High-Speed WiFi</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <FiCoffee size={24} className="text-gold mb-3" />
              <span className="font-inter text-xs tracking-widest uppercase text-white/80">Breakfast Included</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <FiDroplet size={24} className="text-gold mb-3" />
              <span className="font-inter text-xs tracking-widest uppercase text-white/80">Premium Toiletries</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <FiUsers size={24} className="text-gold mb-3" />
              <span className="font-inter text-xs tracking-widest uppercase text-white/80">24/7 Concierge</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="font-inter text-white/60 mb-6">Need help choosing the perfect room?</p>
          <Button variant="primary" size="lg" onClick={scrollToContact}>
            Speak to Our Team
          </Button>
        </div>
      </div>

      {/* Room Detail Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80" onClick={() => setSelectedRoom(null)}>
          <div className="bg-dark border border-gold/30 max-w-2xl w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedRoom(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-gold"
            >
              ✕
            </button>
            <img 
              src={selectedRoom.image} 
              alt={selectedRoom.name}
              className="w-full h-48 object-cover mb-6"
            />
            <h3 className="font-playfair text-3xl text-white mb-2">{selectedRoom.name}</h3>
            <p className="font-inter text-gold text-sm tracking-widest uppercase mb-4">{selectedRoom.tagline}</p>
            <p className="font-inter text-white/60 leading-relaxed mb-6">{selectedRoom.description}</p>
            <div className="flex gap-4">
              <Button variant="primary" onClick={scrollToContact}>Book This Room</Button>
              <Button variant="outline" onClick={() => setSelectedRoom(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default RoomsSection;
import { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import Button from "../common/Button";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiry: "rooms",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert("Thank you for your inquiry. Our team will contact you within 24 hours.");
  };

  return (
    <section id="contact" className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
            Get In Touch
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-white uppercase tracking-wider mb-6">
            Contact <span className="text-gold italic normal-case font-light">Us</span>
          </h2>
          <p className="font-inter text-white/60 max-w-2xl mx-auto">
            Ready to experience Brava? Reach out for reservations, inquiries, or special requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <FiMapPin size={20} />
                </div>
                <div>
                  <h4 className="font-playfair text-lg text-white mb-1">Location</h4>
                  <p className="font-inter text-white/60">Brava Hotel, Ibadan<br />Oyo State, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <FiPhone size={20} />
                </div>
                <div>
                  <h4 className="font-playfair text-lg text-white mb-1">Phone</h4>
                  <p className="font-inter text-white/60">+234 000 000 0000</p>
                  <p className="font-inter text-xs text-white/40">Reservations: +234 000 000 0001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <FiMail size={20} />
                </div>
                <div>
                  <h4 className="font-playfair text-lg text-white mb-1">Email</h4>
                  <p className="font-inter text-white/60">hello@bravahotel.com</p>
                  <p className="font-inter text-xs text-white/40">reservations@bravahotel.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                  <FiClock size={20} />
                </div>
                <div>
                  <h4 className="font-playfair text-lg text-white mb-1">Front Desk</h4>
                  <p className="font-inter text-white/60">24 Hours</p>
                  <p className="font-inter text-xs text-white/40">Check-in: 2:00 PM | Check-out: 12:00 PM</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://wa.me/2340000000000" 
                className="bg-green-600 text-white px-6 py-3 font-inter text-sm tracking-wider uppercase hover:bg-green-700 transition-colors"
              >
                WhatsApp
              </a>
              <a 
                href="tel:+2340000000000" 
                className="border border-gold text-gold px-6 py-3 font-inter text-sm tracking-wider uppercase hover:bg-gold hover:text-dark transition-colors"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 border border-white/10 p-8">
            <h3 className="font-playfair text-2xl text-white mb-6">Send Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-inter text-xs text-white/60 tracking-wider uppercase block mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full bg-dark border border-white/20 px-4 py-3 font-inter text-white focus:border-gold outline-none transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-inter text-xs text-white/60 tracking-wider uppercase block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-dark border border-white/20 px-4 py-3 font-inter text-white focus:border-gold outline-none transition-colors"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="font-inter text-xs text-white/60 tracking-wider uppercase block mb-2">Phone</label>
                  <input
                    type="tel"
                    className="w-full bg-dark border border-white/20 px-4 py-3 font-inter text-white focus:border-gold outline-none transition-colors"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="font-inter text-xs text-white/60 tracking-wider uppercase block mb-2">Inquiry Type</label>
                <select
                  className="w-full bg-dark border border-white/20 px-4 py-3 font-inter text-white focus:border-gold outline-none transition-colors"
                  value={formData.inquiry}
                  onChange={(e) => setFormData({...formData, inquiry: e.target.value})}
                >
                  <option value="rooms">Room Reservation</option>
                  <option value="spa">Spa Booking</option>
                  <option value="dining">Restaurant Reservation</option>
                  <option value="photoshoot">Photoshoot Session</option>
                  <option value="events">Private Event</option>
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div>
                <label className="font-inter text-xs text-white/60 tracking-wider uppercase block mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-dark border border-white/20 px-4 py-3 font-inter text-white focus:border-gold outline-none transition-colors resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <Button variant="primary" size="md" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
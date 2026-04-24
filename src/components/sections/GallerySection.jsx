import { useState } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", category: "Hotel", caption: "Grand Reception" },
  { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", category: "Rooms", caption: "Presidential Suite" },
  { src: "https://www.mozaic-bali.com/wp-content/uploads/2024/07/CRZ02892-1-scaled.jpg", category: "Dining", caption: "Brava Restaurant" },
  { src: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?w=800&q=80", category: "Facilities", caption: "Poolside" },
  { src: "https://fluidspa.com/wp-content/uploads/2022/07/relaxation-massage-or-spa-packages.jpg", category: "Spa", caption: "Oriki Spa" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80", category: "Dining", caption: "Orbit Bar" },
  { src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80", category: "Hotel", caption: "Elegant Hallways" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", category: "Rooms", caption: "Executive Terrace" },
];

const categories = ["All", "Hotel", "Rooms", "Dining", "Spa", "Facilities"];

const GallerySection = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  
  const nextImage = () => setLightbox((prev) => (prev + 1) % filteredImages.length);
  const prevImage = () => setLightbox((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);

  return (
    <section id="gallery" className="bg-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-inter text-xs tracking-[0.3em] uppercase text-gold mb-4 block">
            Visual Journey
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-black text-white uppercase tracking-wider mb-6">
            The <span className="text-gold italic normal-case font-light">Gallery</span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 font-inter text-xs tracking-widest uppercase transition-all ${
                filter === cat
                  ? "bg-gold text-dark"
                  : "bg-white/5 text-white/60 hover:text-white border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div 
              key={image.src} 
              className="aspect-square overflow-hidden cursor-pointer group relative"
              onClick={() => openLightbox(index)}
            >
              <img 
                src={image.src} 
                alt={image.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-inter text-xs text-white tracking-wider uppercase">{image.caption}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-6" onClick={closeLightbox}>
            <button 
              className="absolute top-6 right-6 text-white/60 hover:text-gold"
              onClick={closeLightbox}
            >
              <FiX size={32} />
            </button>
            
            <button 
              className="absolute left-6 text-white/60 hover:text-gold"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <FiChevronLeft size={40} />
            </button>
            
            <button 
              className="absolute right-6 text-white/60 hover:text-gold"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <FiChevronRight size={40} />
            </button>

            <div className="max-w-4xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
              <img 
                src={filteredImages[lightbox].src} 
                alt={filteredImages[lightbox].caption}
                className="max-w-full max-h-[70vh] object-contain"
              />
              <p className="text-center font-inter text-white/80 mt-4">
                {filteredImages[lightbox].caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;
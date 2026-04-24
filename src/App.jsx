import Navbar from "./components/common/Navbar";
import HeroSection from "./components/sections/HeroSection";
import RoomsSection from "./components/sections/RoomsSection";
import DiningSection from "./components/sections/DiningSection";
import SpaSection from "./components/sections/SpaSection";
import PhotoshootSection from "./components/sections/PhotoshootSection";
import GallerySection from "./components/sections/GallerySection";
import ContactSection from "./components/sections/ContactSection";
import Footer from "./components/common/Footer";

function App() {
  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <main>
        <HeroSection />
        <RoomsSection />
        <DiningSection />
        <SpaSection />
        <PhotoshootSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
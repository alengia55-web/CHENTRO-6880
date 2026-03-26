import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, X, ChevronLeft, ChevronRight, Star } from "lucide-react";

const BOOKING_URL = "https://beds24.com/booking2.php?propid=186706";

const images = [
  "/images/suite-1.jpg",
  "/images/suite1-gallery/1.jpg",
  "/images/suite1-gallery/2.jpg",
  "/images/suite1-gallery/3.jpg",
  "/images/suite1-gallery/4.jpg",
  "/images/suite1-gallery/5.jpg",
  "/images/suite1-gallery/6.jpg",
  "/images/suite1-gallery/7.jpg",
  "/images/suite1-gallery/8.jpg",
  "/images/suite1-gallery/9.jpg",
  "/images/suite1-gallery/10.jpg",
];

function Lightbox({ index, onClose, onPrev, onNext }: { index: number; onClose: () => void; onPrev: () => void; onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-white z-10 cursor-pointer">
        <X className="w-7 h-7" />
      </button>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 text-white/60 hover:text-white z-10 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Image */}
      <motion.img
        key={index}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        src={images[index]}
        alt={`Suite photo ${index + 1}`}
        className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 text-white/60 hover:text-white z-10 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Counter */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm">
        {index + 1} / {images.length}
      </div>
    </motion.div>
  );
}

export default function Suite1() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((prev) => (prev !== null ? (prev - 1 + images.length) % images.length : 0));
  const nextImage = () => setLightboxIndex((prev) => (prev !== null ? (prev + 1) % images.length : 0));

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px]">
          <a href="/" className="flex flex-col leading-tight">
            <span className="font-display text-xl font-bold text-foreground tracking-wide">Centro</span>
            <span className="text-[9px] tracking-[0.3em] text-coral uppercase font-medium">Urban Suites</span>
          </a>
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 text-sm text-foreground/70 hover:text-coral transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-coral text-white text-xs font-medium tracking-wide uppercase rounded-full hover:bg-coral-dark transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      </nav>

      {/* Hero image */}
      <div className="pt-[72px]">
        <div
          className="relative h-[50vh] min-h-[350px] cursor-pointer overflow-hidden"
          onClick={() => openLightbox(0)}
        >
          <img src={images[0]} alt="Junior Suite Mountain View" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8">
            <span className="bg-coral text-white text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full">Mountain View</span>
            <h1 className="font-display text-4xl md:text-5xl text-white mt-3">Junior Suite</h1>
          </div>
          <div className="absolute bottom-8 right-8 bg-white/15 backdrop-blur text-white text-xs px-4 py-2 rounded-full border border-white/20">
            Click to view gallery
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left — Info */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl text-foreground mb-4">About this Suite</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              With a magnificent view of the Pindos mountains, this suite of 50 sq.m. is designed to leave you with an unforgettable experience. Complete with a fully-equipped kitchen, a comfortable queen-size bed, a charming living room with a convertible sofa and a bathroom full of amenities.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Indulge in luxury with our superior quality mattresses and superb bed and bath linens. The suite combines the best parts of a hotel with a luxury apartment, outfitted with a generous kitchen and living space to make it truly feel like a home away from home.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mb-10">
              {["Queen bed", "Sofa bed", "Mountain view", "50 sq.m.", "Full kitchen", "Free WiFi", "Air conditioning", "Balcony", "Coffee machine", "Streaming services"].map((f) => (
                <span key={f} className="text-[11px] text-muted-foreground bg-[#F7F3EF] px-3 py-1.5 rounded-full">{f}</span>
              ))}
            </div>

            {/* Gallery grid */}
            <h3 className="font-display text-xl text-foreground mb-5">Photo Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {images.map((img, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg cursor-pointer group"
                  onClick={() => openLightbox(i)}
                >
                  <img
                    src={img}
                    alt={`Suite photo ${i + 1}`}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right — Booking card */}
          <div>
            <div className="bg-[#F7F3EF] rounded-xl p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">9.6/10</span>
              </div>
              <h3 className="font-display text-xl text-foreground mb-1">Junior Suite</h3>
              <p className="text-coral font-medium text-sm mb-6">Mountain View</p>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Size</span>
                  <span className="text-foreground font-medium">50 sq.m.</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <span className="text-muted-foreground">Bed</span>
                  <span className="text-foreground font-medium">Queen + Sofa</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <span className="text-muted-foreground">Guests</span>
                  <span className="text-foreground font-medium">Up to 4</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <span className="text-muted-foreground">View</span>
                  <span className="text-foreground font-medium">Mountain</span>
                </div>
              </div>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 w-full py-3.5 bg-coral text-white text-sm font-medium tracking-wide rounded-full hover:bg-coral-dark transition-colors"
              >
                Check Availability
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-[11px] text-muted-foreground text-center mt-3">
                Redirects to reservation system
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

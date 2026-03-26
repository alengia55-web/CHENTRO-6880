import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  Star,
  MapPin,
  Wifi,
  Car,
  Mountain,
  Coffee,
  ChevronDown,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Quote,
  Eye,
  Home,
  Sparkles,
  CalendarCheck,
  CreditCard,
  BedDouble,
  Search,
} from "lucide-react";
import { LanguageProvider, useLanguage } from "../components/language-context";
import { LiveWidget } from "../components/live-widget";

function useAnimateInView() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return { ref, isInView };
}

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, isInView } = useAnimateInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const BOOKING_URL =
  "https://beds24.com/booking2.php?propid=186706";

/* ─────────────────── NAVBAR ─────────────────── */
function Navbar() {
  const { lang, setLang, t } = useLanguage();
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#hero" className="flex flex-col leading-tight">
          <span className="font-display text-xl font-bold text-foreground tracking-wide">
            Centro
          </span>
          <span className="text-[9px] tracking-[0.3em] text-coral uppercase font-medium">
            Urban Suites
          </span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { key: "about", label: t("nav.about") },
            { key: "suites", label: t("nav.suites") },
            { key: "reviews", label: t("nav.reviews") },
            { key: "contact", label: t("nav.contact") },
          ].map((item) => (
            <a
              key={item.key}
              href={`#${item.key}`}
              className="text-sm text-foreground/70 hover:text-coral transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Lang + CTA */}
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="flex items-center bg-[#F7F3EF] rounded-full overflow-hidden text-[11px] font-medium">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${lang === "en" ? "bg-coral text-white" : "text-foreground/60 hover:text-foreground"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("el")}
              className={`px-3 py-1.5 transition-colors cursor-pointer ${lang === "el" ? "bg-coral text-white" : "text-foreground/60 hover:text-foreground"}`}
            >
              ΕΛ
            </button>
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-coral text-white text-xs font-medium tracking-wide uppercase rounded-full hover:bg-coral-dark transition-colors duration-300"
          >
            {t("nav.book")}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

/* ─────────────────── HERO ─────────────────── */
function Hero() {
  const { t } = useLanguage();
  return (
    <section
      id="hero"
      className="relative pt-[72px] h-screen min-h-[650px] max-h-[900px] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 top-[72px]">
        <img
          src="/images/hero-main.jpg"
          alt="Centro Urban Suites"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "60px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-[3px] bg-coral mb-8 rounded-full"
          />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-lg text-white/80 max-w-lg leading-relaxed mb-10"
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-3.5 bg-coral text-white text-sm font-medium tracking-wide rounded-full hover:bg-coral-dark transition-all duration-300 shadow-lg shadow-coral/25"
            >
              {t("hero.reserve")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#suites"
              className="flex items-center gap-2 px-8 py-3.5 bg-white/15 backdrop-blur text-white text-sm font-medium tracking-wide rounded-full hover:bg-white/25 transition-all duration-300 border border-white/20"
            >
              {t("hero.explore")}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─────────────────── 3 HIGHLIGHTS ─────────────────── */
function Highlights() {
  const { t } = useLanguage();
  const items = [
    {
      icon: Mountain,
      title: t("hl.meteora"),
      desc: t("hl.meteora.desc"),
    },
    {
      icon: Sparkles,
      title: t("hl.suites"),
      desc: t("hl.suites.desc"),
    },
    {
      icon: MapPin,
      title: t("hl.location"),
      desc: t("hl.location.desc"),
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {items.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.12}>
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-coral/10 flex items-center justify-center group-hover:bg-coral/20 transition-colors duration-300">
                  <item.icon
                    className="w-7 h-7 text-coral"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {item.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── ABOUT / EXCELLENCE ─────────────────── */
function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-20 md:py-28 bg-[#F7F3EF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div>
            <FadeUp>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-2 leading-tight">
                {t("about.title1")}
              </h2>
              <h2 className="font-display text-3xl md:text-4xl italic text-coral mb-8 leading-tight">
                {t("about.title2")}
              </h2>
            </FadeUp>
            <FadeUp delay={0.15}>
              <p className="text-muted-foreground leading-relaxed mb-5">
                {t("about.p1")}
              </p>
            </FadeUp>
            <FadeUp delay={0.25}>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t("about.p2")}
              </p>
            </FadeUp>
            <FadeUp delay={0.35}>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">9.6/10</span>{" "}
                  {t("about.reviews")}
                </span>
              </div>
            </FadeUp>
          </div>

          {/* Image side with badge */}
          <FadeUp delay={0.2}>
            <div className="relative">
              <img
                src="/images/exterior.jpg"
                alt="Centro Urban Suites"
                className="w-full rounded-lg shadow-xl aspect-[4/3] object-cover"
              />
              {/* Gold badge */}
              <div className="absolute -bottom-6 right-6 md:right-10 bg-white rounded-full w-28 h-28 shadow-xl flex flex-col items-center justify-center border-4 border-gold-badge">
                <span className="font-display text-2xl font-bold text-gold-badge leading-none">
                  9.6
                </span>
                <span className="text-[8px] tracking-wider uppercase text-gold-badge font-semibold mt-1">
                  Exceptional
                </span>
                <div className="flex gap-0.5 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-2.5 h-2.5 fill-gold-badge text-gold-badge"
                    />
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── MASONRY GALLERY ─────────────────── */
function Gallery() {
  const { t } = useLanguage();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const images = [
    { src: "/images/gallery/1.jpg", span: "row-span-2" },
    { src: "/images/gallery/2.jpg", span: "" },
    { src: "/images/gallery/3.jpg", span: "" },
    { src: "/images/gallery/4.jpg", span: "row-span-2" },
    { src: "/images/gallery/5.jpg", span: "" },
    { src: "/images/gallery/6.jpg", span: "" },
    { src: "/images/gallery/7.jpg", span: "row-span-2" },
    { src: "/images/gallery/8.jpg", span: "" },
    { src: "/images/gallery/9.jpg", span: "" },
    { src: "/images/gallery/10.jpg", span: "" },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <FadeUp>
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase text-coral font-medium mb-3">
              {t("nav.about") === "Σχετικά" ? "Γκαλερί" : "Gallery"}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              {t("nav.about") === "Σχετικά" ? "Ανακαλύψτε τον Χώρο μας" : "Explore Our Space"}
            </h2>
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-2 md:gap-3">
            {images.map((img, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-lg cursor-pointer group ${img.span}`}
                onClick={() => setLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={`Centro Urban Suites gallery ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white z-10 cursor-pointer text-2xl"
            >
              ✕
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + images.length) % images.length); }}
              className="absolute left-4 md:left-8 text-white/60 hover:text-white z-10 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-6 h-6 rotate-90" />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={images[lightbox].src}
              alt={`Gallery photo ${lightbox + 1}`}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
              className="absolute right-4 md:right-8 text-white/60 hover:text-white z-10 bg-white/10 rounded-full p-2 hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-6 h-6 -rotate-90" />
            </button>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm">
              {lightbox + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─────────────────── REVIEWS ─────────────────── */
function Reviews() {
  const { t } = useLanguage();
  const reviews = [
    {
      text: "Wow what a great place to land to see Meteora! We were so comfortable in this elegant, sophisticated apartment which was so clean and well equipped.",
      name: "Annette",
      country: "Australia",
      avatar: "A",
    },
    {
      text: "The apartment was just amazing, perfectly equipped, with everything you need. Has a parking very close, downstairs you have a coffee shop for breakfast.",
      name: "Barbu Flavia",
      country: "Romania",
      avatar: "B",
    },
    {
      text: "The location was excellent, very close to the center and yet quiet with a magnificent view of the Meteora rocks. Would highly recommend.",
      name: "Vaios",
      country: "Greece",
      avatar: "V",
    },
  ];

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-coral font-medium mb-3">
              {t("reviews.label")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              {t("reviews.title")}
            </h2>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <FadeUp key={review.name} delay={i * 0.12}>
              <div className="bg-coral rounded-xl p-7 h-full flex flex-col text-white shadow-lg shadow-coral/15 hover:shadow-xl hover:shadow-coral/20 transition-shadow duration-300">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-white text-white"
                    />
                  ))}
                </div>
                {/* Title */}
                <h4 className="font-display text-lg mb-3">
                  {i === 0
                    ? t("reviews.t1")
                    : i === 1
                      ? t("reviews.t2")
                      : t("reviews.t3")}
                </h4>
                {/* Text */}
                <p className="text-sm text-white/85 leading-relaxed flex-1 mb-6">
                  "{review.text}"
                </p>
                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/20">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-semibold">
                    {review.avatar}
                  </div>
                  <div>
                    <span className="text-sm font-medium block">
                      {review.name}
                    </span>
                    <span className="text-xs text-white/70">
                      {review.country}
                    </span>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── BOOK A ROOM / SUITES ─────────────────── */
function Suites() {
  const { t } = useLanguage();
  const rooms = [
    {
      name: "Junior Suite",
      subtitle: "Suite 1",
      image: "/images/suite-1.jpg",
      color: "bg-coral",
      features: ["Mountain view", "Balcony", "2 Spaces", "50 sq.m."],
      galleryUrl: "/suite/mountain-view",
    },
    {
      name: "Junior Suite",
      subtitle: "Suite 2",
      image: "/images/suite-2.jpg",
      color: "bg-emerald-500",
      features: ["City view", "Balcony", "2 Spaces", "50 sq.m."],
      galleryUrl: "/suite/panoramic",
    },
    {
      name: "Junior Suite",
      subtitle: "Suite 3",
      image: "/images/suite-3.jpg",
      color: "bg-amber-500",
      features: ["Mountain view", "Balcony", "50 sq.m."],
      galleryUrl: "/suite/with-balcony",
    },
    {
      name: "Junior Suite",
      subtitle: "Suite 4",
      image: "/images/suite-4.jpg",
      color: "bg-sky-500",
      features: ["City view", "Balcony", "50 sq.m."],
      galleryUrl: "/suite/deluxe",
    },
    {
      name: "Junior Suite",
      subtitle: "Suite 5",
      image: "/images/suite-5.jpg",
      color: "bg-violet-500",
      features: ["Mountain view", "Balcony", "2 Spaces", "50 sq.m."],
      galleryUrl: "/suite/superior",
    },
    {
      name: "Junior Suite",
      subtitle: "Suite 6",
      image: "/images/suite-6.jpg",
      color: "bg-rose-500",
      features: ["City view", "Balcony", "2 Spaces", "50 sq.m."],
      galleryUrl: "/suite/classic",
    },
  ];

  return (
    <section id="suites" className="py-20 md:py-28 bg-[#F7F3EF]">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <FadeUp>
          <div className="text-center mb-6">
            <p className="text-xs tracking-[0.3em] uppercase text-coral font-medium mb-3">
              {t("suites.label")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
              {t("suites.title")}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
              {t("suites.desc")}
            </p>
          </div>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {rooms.map((room, i) => (
            <FadeUp key={room.subtitle} delay={i * 0.12}>
              <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={`${room.name} ${room.subtitle}`}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Category label */}
                  <span
                    className={`absolute top-4 left-4 ${room.color} text-white text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full`}
                  >
                    {room.subtitle}
                  </span>
                </div>
                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-lg text-foreground mb-1">
                    {room.name}
                  </h3>
                  <p className="text-sm text-coral font-medium mb-4">
                    {room.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {room.features.map((f) => (
                      <span
                        key={f}
                        className="text-[11px] text-muted-foreground bg-[#F7F3EF] px-2.5 py-1 rounded-full"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {room.galleryUrl ? (
                      <>
                        <a
                          href={room.galleryUrl}
                          className="group/btn flex items-center justify-center gap-2 flex-1 py-3 border border-coral text-coral text-xs font-medium tracking-wide uppercase rounded-full hover:bg-coral/5 transition-colors duration-300"
                        >
                          {t("suites.gallery")}
                        </a>
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn flex items-center justify-center gap-2 flex-1 py-3 bg-coral text-white text-xs font-medium tracking-wide uppercase rounded-full hover:bg-coral-dark transition-colors duration-300"
                        >
                          Book Now
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                      </>
                    ) : (
                      <a
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex items-center justify-center gap-2 w-full py-3 bg-coral text-white text-xs font-medium tracking-wide uppercase rounded-full hover:bg-coral-dark transition-colors duration-300"
                      >
                        Book Now
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>


      </div>
    </section>
  );
}

/* ─────────────────── BREAKFAST ─────────────────── */
function Breakfast() {
  const { t } = useLanguage();
  const images = [
    "/images/breakfast/4.jpg",
    "/images/breakfast/5.png",
    "/images/breakfast/6.png",
    "/images/breakfast/7.png",
    "/images/breakfast/8.png",
    "/images/breakfast/9.png",
    "/images/breakfast/10.png",
    "/images/breakfast/11.png",
    "/images/breakfast/12.png",
    "/images/breakfast/13.png",
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images grid */}
          <FadeUp>
            <div className="grid grid-cols-3 gap-2">
              {images.map((img, i) => (
                <div key={i} className="overflow-hidden rounded-lg">
                  <img
                    src={img}
                    alt={`Pocapū breakfast ${i + 1}`}
                    className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Text */}
          <div>
            <FadeUp delay={0.1}>
              <p className="text-xs tracking-[0.3em] uppercase text-coral font-medium mb-3">
                {t("breakfast.label")}
              </p>
            </FadeUp>
            <FadeUp delay={0.2}>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-2 leading-tight">
                {t("breakfast.title1")}
              </h2>
              <h2 className="font-display text-3xl md:text-4xl italic text-coral mb-6 leading-tight">
                {t("breakfast.title2")}
              </h2>
            </FadeUp>
            <FadeUp delay={0.3}>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t("breakfast.desc")}
              </p>
            </FadeUp>
            <FadeUp delay={0.4}>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 bg-[#F7F3EF] rounded-lg">
                  <Clock className="w-5 h-5 text-coral shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-sm font-medium text-foreground block">{t("breakfast.hours")}</span>
                    <span className="text-sm text-muted-foreground">{t("breakfast.hours.val")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#F7F3EF] rounded-lg">
                  <Coffee className="w-5 h-5 text-coral shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-sm font-medium text-foreground block">Price</span>
                    <span className="text-sm text-muted-foreground">{t("breakfast.price.val")}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#F7F3EF] rounded-lg">
                  <MapPin className="w-5 h-5 text-coral shrink-0" strokeWidth={1.5} />
                  <div>
                    <span className="text-sm font-medium text-foreground block">Location</span>
                    <span className="text-sm text-muted-foreground">{t("breakfast.loc.val")}</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── HOW TO BOOK ─────────────────── */
function HowToBook() {
  const { t } = useLanguage();
  const steps = [
    {
      icon: Search,
      step: "01",
      title: t("htb.s1"),
      desc: t("htb.s1.desc"),
    },
    {
      icon: BedDouble,
      step: "02",
      title: t("htb.s2"),
      desc: t("htb.s2.desc"),
    },
    {
      icon: CreditCard,
      step: "03",
      title: t("htb.s3"),
      desc: t("htb.s3.desc"),
    },
    {
      icon: CalendarCheck,
      step: "04",
      title: t("htb.s4"),
      desc: t("htb.s4.desc"),
    },
  ];

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/meteora.jpg"
          alt="Meteora"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-coral/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-white/70 font-medium mb-3">
              {t("htb.label")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-white">
              {t("htb.title")}
            </h2>
          </div>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <FadeUp key={s.step} delay={i * 0.1}>
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-colors duration-300 border border-white/10">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-bold text-white/50 tracking-wider">
                  STEP {s.step}
                </span>
                <h4 className="font-display text-lg text-white mt-2 mb-2">
                  {s.title}
                </h4>
                <p className="text-sm text-white/75 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.5}>
          <div className="text-center mt-12">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-10 py-4 bg-white text-coral text-sm font-semibold tracking-wide rounded-full hover:bg-white/90 transition-colors duration-300 shadow-lg"
            >
              {t("htb.cta")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ─────────────────── LOCATION & AMENITIES ─────────────────── */
function LocationSection() {
  const { t } = useLanguage();
  const amenities = [
    { icon: Wifi, label: "Free WiFi" },
    { icon: Car, label: "Free Parking" },
    { icon: Coffee, label: "Full Kitchen" },
    { icon: Mountain, label: "Mountain Views" },
    { icon: Eye, label: "Daily Housekeeping" },
    { icon: Home, label: "Family Rooms" },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Location info */}
          <div>
            <FadeUp>
              <p className="text-xs tracking-[0.3em] uppercase text-coral font-medium mb-3">
                {t("loc.label")}
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8">
                {t("loc.title")}
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="space-y-4 mb-10">
                {[
                  { icon: MapPin, label: "4 Vlachava, Kalabaka 42200, Greece" },
                  { icon: Clock, label: t("loc.checkin") },
                  {
                    icon: Phone,
                    label: t("loc.langs"),
                  },
                  {
                    icon: Mail,
                    label: "info@centrourbansuites.gr",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3"
                  >
                    <item.icon
                      className="w-5 h-5 text-coral mt-0.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span className="text-sm text-foreground/80">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-coral font-medium mb-4">
                {t("loc.distances")}
              </h4>
              <div className="space-y-3">
                {[
                  { place: "Meteora Monasteries", dist: "3.7 mi" },
                  { place: "Kalambaka Train Station", dist: "2,100 ft" },
                  { place: "KTEL Bus Station", dist: "0.5 mi" },
                  { place: "Central Square (Plateia Dimarcheiou)", dist: "350 ft" },
                  { place: "Natural History & Mushroom Museum", dist: "0.3 mi" },
                  { place: "Panellinion Taverna", dist: "150 ft" },
                  { place: "Restaurant Meteora (Gkertsou)", dist: "0.2 mi" },
                  { place: "Byzantine Church of the Assumption", dist: "0.3 mi" },
                  { place: "Pocapū Café", dist: "Ground floor" },
                ].map((p) => (
                  <div
                    key={p.place}
                    className="flex items-center justify-between py-2.5 border-b border-border"
                  >
                    <span className="text-sm text-foreground/80">
                      {p.place}
                    </span>
                    <span className="text-xs font-medium text-coral">
                      {p.dist}
                    </span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right — Image + amenities */}
          <div>
            <FadeUp delay={0.15}>
              <img
                src="/images/location.jpg"
                alt="Centro Urban Suites location"
                className="w-full rounded-xl shadow-lg aspect-[4/3] object-cover mb-8"
              />
            </FadeUp>

            <FadeUp delay={0.25}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-coral font-medium mb-4">
                {t("loc.amenities")}
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {amenities.map((a) => (
                  <div
                    key={a.label}
                    className="flex flex-col items-center gap-2 p-4 rounded-lg bg-[#F7F3EF] text-center"
                  >
                    <a.icon
                      className="w-5 h-5 text-coral"
                      strokeWidth={1.5}
                    />
                    <span className="text-[11px] text-foreground/70">
                      {a.label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── FAQ ─────────────────── */
function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  const faqs = [
    {
      q: "What types of suites are available at Centro Urban Suites?",
      a: "We offer 6 Junior Suites, each 50 sq.m., featuring a queen-size bed, living room with convertible sofa, fully-equipped kitchen, and private bathroom. Suites are available with mountain views, city views, and balcony options.",
    },
    {
      q: "What are the check-in and check-out times?",
      a: "Check-in is from 3:00 PM to 12:00 AM. Check-out is from 7:00 AM to 11:00 AM. Please inform us of your expected arrival time in advance.",
    },
    {
      q: "Is breakfast available?",
      a: "Yes! Pocapū Brunch & Breakfast is located on the ground floor, right beneath the suites. Breakfast is served daily from 7:00 AM to 10:00 AM at €10 per person.",
    },
    {
      q: "Is parking available?",
      a: "Yes, free on-site parking is available for all guests during their stay.",
    },
    {
      q: "How far is Centro Urban Suites from Meteora?",
      a: "The Meteora monasteries are approximately 3.7 miles (6 km) from the property. The nearest monastery, Agios Nikolaos Anapafsas, is 1.8 miles away. Cycling and hiking trails to Meteora are easily accessible.",
    },
    {
      q: "Is there free WiFi?",
      a: "Yes, complimentary high-speed WiFi is available throughout all suites and common areas.",
    },
    {
      q: "Are pets allowed?",
      a: "Unfortunately, pets are not allowed at Centro Urban Suites.",
    },
    {
      q: "What amenities are included in each suite?",
      a: "Every suite includes air conditioning, free WiFi, a fully-equipped kitchen with coffee machine, flat-screen TV with streaming services, premium bed and bath linens, daily housekeeping, and a private balcony.",
    },
    {
      q: "How do I get to Centro Urban Suites from the train station?",
      a: "Kalambaka Train Station is only 2,100 ft (about a 5-minute walk) from the property. The KTEL Bus Station is approximately 0.5 miles away.",
    },
    {
      q: "Is Centro Urban Suites suitable for families?",
      a: "Yes! Children of all ages are welcome. Each suite accommodates up to 4 guests with the convertible sofa bed. Cribs are available upon request for €10 per night.",
    },
    {
      q: "What languages does the staff speak?",
      a: "Our team speaks Greek, English, and German.",
    },
    {
      q: "What is the cancellation policy?",
      a: "Cancellation and prepayment policies vary depending on the suite type and dates. Please check the conditions when making your reservation through our booking system.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-[#F7F3EF]">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <FadeUp>
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-coral font-medium mb-3">
              {t("faq.label")}
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground">
              {t("faq.title")}
            </h2>
          </div>
        </FadeUp>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FadeUp key={i} delay={i * 0.05}>
              <div className="bg-white rounded-lg border border-border overflow-hidden">
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-foreground pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-coral shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── FOOTER ─────────────────── */
function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-dark-footer text-white py-16">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Logo centered */}
        <div className="text-center mb-12">
          <span className="font-display text-3xl tracking-wider">Centro</span>
          <div className="text-[10px] tracking-[0.35em] text-coral uppercase mt-1">
            Urban Suites
          </div>
          <div className="w-12 h-[2px] bg-coral mx-auto mt-4 rounded-full" />
        </div>

        {/* Footer columns */}
        <div className="grid sm:grid-cols-3 gap-10 mb-12 text-center sm:text-left">
          <div>
            <h4 className="text-xs tracking-wider uppercase text-white/50 mb-4 font-medium">
              {t("footer.address")}
            </h4>
            <p className="text-sm text-white/70 leading-relaxed">
              4 Vlachava
              <br />
              Kalabaka 42200
              <br />
              Greece
            </p>
          </div>
          <div>
            <h4 className="text-xs tracking-wider uppercase text-white/50 mb-4 font-medium">
              {t("footer.reservations")}
            </h4>
            <p className="text-sm text-white/70 leading-relaxed">
              Check-in: 3:00 PM
              <br />
              Check-out: 11:00 AM
              <br />
              License: 1280925
            </p>
          </div>
          <div>
            <h4 className="text-xs tracking-wider uppercase text-white/50 mb-4 font-medium">
              {t("footer.links")}
            </h4>
            <div className="space-y-2">
              {["About", "Suites", "Reviews", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-sm text-white/70 hover:text-coral transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Centro Urban Suites. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────── PAGE ─────────────────── */
export default function Index() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Hero />
        <Highlights />
        <About />
        <Gallery />
        <Reviews />
        <Suites />
        <Breakfast />
        <HowToBook />
        <LocationSection />
        <FAQ />
        <Footer />
        <LiveWidget />
      </div>
    </LanguageProvider>
  );
}

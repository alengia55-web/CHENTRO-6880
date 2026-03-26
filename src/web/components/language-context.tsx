import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "en" | "el";

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.about": { en: "About", el: "Σχετικά" },
  "nav.suites": { en: "Suites", el: "Σουίτες" },
  "nav.reviews": { en: "Reviews", el: "Κριτικές" },
  "nav.contact": { en: "Contact", el: "Επικοινωνία" },
  "nav.book": { en: "Book Now", el: "Κράτηση" },
  "nav.signin": { en: "Sign In", el: "Σύνδεση" },

  // Hero
  "hero.title": { en: "A Luxury Stay", el: "Πολυτελής Διαμονή" },
  "hero.subtitle": { en: "Experience the perfect blend of modern elegance and breathtaking Meteora views at Centro Urban Suites, Kalabaka.", el: "Ζήστε τον τέλειο συνδυασμό μοντέρνας κομψότητας και εκπληκτικής θέας στα Μετέωρα στο Centro Urban Suites, Καλαμπάκα." },
  "hero.reserve": { en: "Reserve Your Suite", el: "Κρατήστε τη Σουίτα σας" },
  "hero.explore": { en: "Explore Suites", el: "Εξερευνήστε τις Σουίτες" },
  "hero.location": { en: "Kalabaka · Meteora · Greece", el: "Καλαμπάκα · Μετέωρα · Ελλάδα" },

  // Highlights
  "hl.meteora": { en: "Meteora Views", el: "Θέα Μετεώρων" },
  "hl.meteora.desc": { en: "Breathtaking panoramic views of the majestic Meteora rocks and Pindos mountains from your private balcony.", el: "Εκπληκτική πανοραμική θέα στα μεγαλοπρεπή Μετέωρα και τα βουνά της Πίνδου από το ιδιωτικό σας μπαλκόνι." },
  "hl.suites": { en: "Modern Suites", el: "Μοντέρνες Σουίτες" },
  "hl.suites.desc": { en: "Elegant 50 sq.m. junior suites complete with fully-equipped kitchen, queen bed, and premium amenities.", el: "Κομψές σουίτες 50 τ.μ. με πλήρως εξοπλισμένη κουζίνα, διπλό κρεβάτι και premium παροχές." },
  "hl.location": { en: "Prime Location", el: "Κορυφαία Τοποθεσία" },
  "hl.location.desc": { en: "In the heart of Kalabaka, steps from restaurants, shops, and easy access to Meteora monasteries.", el: "Στην καρδιά της Καλαμπάκας, δίπλα σε εστιατόρια, καταστήματα και εύκολη πρόσβαση στα μοναστήρια των Μετεώρων." },

  // About
  "about.welcome": { en: "Welcome to", el: "Καλώς ήρθατε στο" },
  "about.title1": { en: "Centro Urban Suites /", el: "Centro Urban Suites /" },
  "about.title2": { en: "Excellence in Kalabaka", el: "Αριστεία στην Καλαμπάκα" },
  "about.p1": { en: "Our aim is to create an ideal, luxurious atmosphere for you, so that you may have a relaxing and memorable vacation in Meteora. With a magnificent view of the Pindos mountains, our suites of 50 sq.m. are designed to leave you with an unforgettable experience.", el: "Στόχος μας είναι να δημιουργήσουμε μια ιδανική, πολυτελή ατμόσφαιρα για εσάς, ώστε να απολαύσετε χαλαρές και αξέχαστες διακοπές στα Μετέωρα. Με υπέροχη θέα στα βουνά της Πίνδου, οι σουίτες μας των 50 τ.μ. είναι σχεδιασμένες να σας χαρίσουν μια αξέχαστη εμπειρία." },
  "about.p2": { en: "An apart-hotel that combines the best parts of a hotel with a luxury apartment — outfitted with a generous kitchen and living space to make it feel like a home away from home, with superior quality mattresses and superb bed and bath linens.", el: "Ένα apart-hotel που συνδυάζει τα καλύτερα στοιχεία ενός ξενοδοχείου με ένα πολυτελές διαμέρισμα — εξοπλισμένο με ευρύχωρη κουζίνα και σαλόνι για να νιώσετε σαν στο σπίτι σας, με κορυφαίας ποιότητας στρώματα και εξαιρετικά σεντόνια." },
  "about.reviews": { en: "from 671 reviews", el: "από 671 κριτικές" },

  // Reviews
  "reviews.label": { en: "Testimonials", el: "Μαρτυρίες" },
  "reviews.title": { en: "What Our Guests Say", el: "Τι Λένε οι Επισκέπτες μας" },
  "reviews.t1": { en: "Perfect Stay", el: "Τέλεια Διαμονή" },
  "reviews.t2": { en: "Amazing Place", el: "Εκπληκτικό Μέρος" },
  "reviews.t3": { en: "Excellent Location", el: "Εξαιρετική Τοποθεσία" },

  // Suites
  "suites.label": { en: "Accommodations", el: "Καταλύματα" },
  "suites.title": { en: "Book a Room", el: "Κρατήστε Δωμάτιο" },
  "suites.desc": { en: "Each suite is complete with a fully-equipped kitchen, comfortable queen-size bed, charming living room with convertible sofa, and a bathroom full of premium amenities.", el: "Κάθε σουίτα διαθέτει πλήρως εξοπλισμένη κουζίνα, άνετο διπλό κρεβάτι, γοητευτικό σαλόνι με μετατρεπόμενο καναπέ και μπάνιο με premium παροχές." },
  "suites.gallery": { en: "View Gallery", el: "Γκαλερί" },
  "suites.book": { en: "Book Now", el: "Κράτηση" },

  // Breakfast
  "breakfast.label": { en: "Breakfast Available", el: "Πρωινό Διαθέσιμο" },
  "breakfast.title1": { en: "Pocapū Brunch", el: "Pocapū Brunch" },
  "breakfast.title2": { en: "& Breakfast", el: "& Breakfast" },
  "breakfast.desc": { en: "Start your morning right at Pocapū Brunch & Breakfast, located right beneath Centro Urban Suites. Enjoy a freshly prepared breakfast with a variety of options to fuel your day of exploring Meteora.", el: "Ξεκινήστε το πρωί σας σωστά στο Pocapū Brunch & Breakfast, που βρίσκεται ακριβώς κάτω από το Centro Urban Suites. Απολαύστε φρεσκοφτιαγμένο πρωινό με ποικιλία επιλογών." },
  "breakfast.hours": { en: "Serving Hours", el: "Ώρες Σερβιρίσματος" },
  "breakfast.hours.val": { en: "7:00 AM — 10:00 AM daily", el: "7:00 π.μ. — 10:00 π.μ. καθημερινά" },
  "breakfast.price": { en: "Price", el: "Τιμή" },
  "breakfast.price.val": { en: "€10 per person", el: "€10 ανά άτομο" },
  "breakfast.loc": { en: "Location", el: "Τοποθεσία" },
  "breakfast.loc.val": { en: "Ground floor, right beneath the suites", el: "Ισόγειο, ακριβώς κάτω από τις σουίτες" },

  // How to Book
  "htb.label": { en: "Simple Process", el: "Απλή Διαδικασία" },
  "htb.title": { en: "How to Book Your Stay", el: "Πώς να Κάνετε Κράτηση" },
  "htb.s1": { en: "Check Availability", el: "Ελέγξτε Διαθεσιμότητα" },
  "htb.s1.desc": { en: "Select your desired dates and browse our available suites.", el: "Επιλέξτε τις ημερομηνίες σας και δείτε τις διαθέσιμες σουίτες." },
  "htb.s2": { en: "Choose Your Suite", el: "Επιλέξτε Σουίτα" },
  "htb.s2.desc": { en: "Pick from our Junior Suites with mountain view or private balcony options.", el: "Επιλέξτε από τις Junior Σουίτες μας με θέα βουνού ή ιδιωτικό μπαλκόνι." },
  "htb.s3": { en: "Confirm & Pay", el: "Επιβεβαίωση & Πληρωμή" },
  "htb.s3.desc": { en: "Secure your reservation with flexible cancellation policies and easy payment.", el: "Εξασφαλίστε την κράτησή σας με ευέλικτη πολιτική ακύρωσης." },
  "htb.s4": { en: "Enjoy Your Stay", el: "Απολαύστε τη Διαμονή" },
  "htb.s4.desc": { en: "Check in from 3 PM and enjoy your luxurious home away from home in Meteora.", el: "Check in από τις 3 μ.μ. και απολαύστε το πολυτελές σπίτι σας στα Μετέωρα." },
  "htb.cta": { en: "Reserve Now", el: "Κρατήστε Τώρα" },

  // Location
  "loc.label": { en: "Location & Contact", el: "Τοποθεσία & Επικοινωνία" },
  "loc.title": { en: "Find Us in Kalabaka", el: "Βρείτε μας στην Καλαμπάκα" },
  "loc.distances": { en: "Distances", el: "Αποστάσεις" },
  "loc.amenities": { en: "Amenities", el: "Παροχές" },
  "loc.checkin": { en: "Check-in: 3 PM — Check-out: 11 AM", el: "Check-in: 3 μ.μ. — Check-out: 11 π.μ." },
  "loc.langs": { en: "Languages: Greek, English, German", el: "Γλώσσες: Ελληνικά, Αγγλικά, Γερμανικά" },

  // FAQ
  "faq.label": { en: "Have Questions?", el: "Έχετε Ερωτήσεις;" },
  "faq.title": { en: "Frequently Asked Questions", el: "Συχνές Ερωτήσεις" },

  // Footer
  "footer.desc": { en: "A luxury aparthotel experience at the foot of the majestic Meteora rocks in Kalabaka, Greece.", el: "Μια πολυτελής εμπειρία apart-hotel στους πρόποδες των μεγαλοπρεπών Μετεώρων στην Καλαμπάκα." },
  "footer.address": { en: "Our Address", el: "Διεύθυνση" },
  "footer.reservations": { en: "Reservations", el: "Κρατήσεις" },
  "footer.links": { en: "Quick Links", el: "Σύνδεσμοι" },
  "footer.rights": { en: "All rights reserved.", el: "Με επιφύλαξη παντός δικαιώματος." },

  // Widget
  "widget.viewing": { en: "viewed today", el: "είδαν σήμερα" },
  "widget.booked": { en: "booked (24h)", el: "κράτησαν (24ω)" },
  "widget.live": { en: "viewing now", el: "βλέπουν τώρα" },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = (key: string) => translations[key]?.[lang] ?? key;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

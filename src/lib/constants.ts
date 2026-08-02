export const CLINIC = {
  name: "Family Veterinary Clinic",
  shortName: "FVC",
  phone: "0720.123.123",
  phoneHref: "tel:+40720123123",
  address: "Strada Maria Rosetti 26A, Bucharest 020487",
  email: "contact@familyvetclinic.ro",
  hours: "Mon – Fri: 09:00 – 19:00 | Sat: 09:00 – 14:00",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    title: "General consultation",
    description: "Full examination, diagnosis, and a personalized treatment plan.",
    price: "150 RON",
    image: "/images/vet/alexander-mass-yme-xntjSKY-unsplash.jpg",
  },
  {
    title: "Vaccination & deworming",
    description: "Complete protection against common diseases and parasites.",
    price: "80 – 200 RON",
    image: "/images/vet/ayla-verschueren-nWKMtmbpxQs-unsplash.jpg",
  },
  {
    title: "Surgery",
    description: "Surgical procedures in sterile conditions with monitored anesthesia.",
    price: "from 400 RON",
    image: "/images/vet/creab-thepolymath-Tj96knosam0-unsplash.jpg",
  },
  {
    title: "Dental care",
    description: "Dental cleaning, extractions, and treatments for oral health.",
    price: "200 – 500 RON",
    image: "/images/vet/judy-beth-morris-qqT6nYoG5xg-unsplash.jpg",
  },
  {
    title: "Laboratory tests",
    description: "Hematology, biochemistry, and rapid diagnostic testing.",
    price: "50 – 300 RON",
    image: "/images/vet/karlo-tottoc-ybZ5hRxaWS4-unsplash.jpg",
  },
  {
    title: "Hospitalization & monitoring",
    description: "24/7 care for patients who require medical supervision.",
    price: "150 RON / day",
    image: "/images/vet/nils-huenerfuerst-XA2ozv0mTL8-unsplash.jpg",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Maria Popescu",
    role: "Dog owner",
    quote:
      "The team here saved our dog in an emergency. Professionalism and empathy at the highest level.",
    image: "/images/testimonials/christopher-campbell-rDEOVtE7vOs-unsplash.jpg",
  },
  {
    name: "Andrei Ionescu",
    role: "Cat owner",
    quote:
      "We've been coming here with our cat for three years. The vets are patient, explain everything clearly, and the prices are fair.",
    image: "/images/testimonials/ian-dooley-d1UPkiFd04A-unsplash.jpg",
  },
  {
    name: "Elena Dumitrescu",
    role: "Rabbit owner",
    quote:
      "We didn't think we'd find a good vet for our rabbit. They treated him with so much care — I recommend them wholeheartedly!",
    image: "/images/testimonials/jake-nackos-IF9TK5Uy-KI-unsplash.jpg",
  },
  {
    name: "Cristina Munteanu",
    role: "Dog owner",
    quote:
      "The clinic is impeccably clean, the staff is friendly, and appointments run on time. An excellent experience every visit.",
    image: "/images/testimonials/litoon-dev-EChJc34zNbw-unsplash.jpg",
  },
  {
    name: "Radu Georgescu",
    role: "Cat owner",
    quote:
      "I appreciated the transparency around costs and how they kept us informed at every stage of treatment.",
    image: "/images/testimonials/podmatch-bc9HivhcT6E-unsplash.jpg",
  },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/40720123123",
    icon: "whatsapp",
  },
] as const;

export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Strada+Maria+Rosetti+26A,+Bucure%C8%99ti+020487&z=16&output=embed";

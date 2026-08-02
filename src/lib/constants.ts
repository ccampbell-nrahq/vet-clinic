export const CLINIC = {
  name: "Clinica Veterinara Familiei",
  shortName: "CVF",
  phone: "0720.123.123",
  phoneHref: "tel:+40720123123",
  address: "Strada Maria Rosetti 26A, București 020487",
  email: "contact@clinicaveterinara.ro",
  hours: "Luni – Vineri: 09:00 – 19:00 | Sâmbătă: 09:00 – 14:00",
} as const;

export const NAV_LINKS = [
  { label: "Acasă", href: "#hero" },
  { label: "Servicii", href: "#services" },
  { label: "Testimoniale", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    title: "Consultație generală",
    description: "Examinare completă, diagnostic și plan de tratament personalizat.",
    price: "150 RON",
    image: "/images/vet/alexander-mass-yme-xntjSKY-unsplash.jpg",
  },
  {
    title: "Vaccinare & deparazitare",
    description: "Protecție completă împotriva bolilor comune și paraziților.",
    price: "80 – 200 RON",
    image: "/images/vet/ayla-verschueren-nWKMtmbpxQs-unsplash.jpg",
  },
  {
    title: "Chirurgie",
    description: "Intervenții chirurgicale în condiții sterile, cu anestezie monitorizată.",
    price: "de la 400 RON",
    image: "/images/vet/creab-thepolymath-Tj96knosam0-unsplash.jpg",
  },
  {
    title: "Stomatologie",
    description: "Curățare dentară, extracții și tratamente pentru sănătatea dentară.",
    price: "200 – 500 RON",
    image: "/images/vet/judy-beth-morris-qqT6nYoG5xg-unsplash.jpg",
  },
  {
    title: "Analize de laborator",
    description: "Hematologie, biochimie și teste diagnostice rapide.",
    price: "50 – 300 RON",
    image: "/images/vet/karlo-tottoc-ybZ5hRxaWS4-unsplash.jpg",
  },
  {
    title: "Internare & monitorizare",
    description: "Îngrijire 24/7 pentru pacienții care necesită supraveghere medicală.",
    price: "150 RON / zi",
    image: "/images/vet/nils-huenerfuerst-XA2ozv0mTL8-unsplash.jpg",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Maria Popescu",
    role: "Proprietar de câine",
    quote:
      "Echipa de aici ne-a salvat câinele într-o situație de urgență. Profesionalism și empatie la cel mai înalt nivel.",
    image: "/images/testimonials/christopher-campbell-rDEOVtE7vOs-unsplash.jpg",
  },
  {
    name: "Andrei Ionescu",
    role: "Proprietar de pisică",
    quote:
      "De trei ani venim aici cu pisica noastră. Medicii sunt răbdători, explică totul clar și prețurile sunt corecte.",
    image: "/images/testimonials/ian-dooley-d1UPkiFd04A-unsplash.jpg",
  },
  {
    name: "Elena Dumitrescu",
    role: "Proprietar de iepuraș",
    quote:
      "Nu credeam că găsim un veterinar bun pentru iepurașul nostru. Aici l-au tratat cu atâta grijă — recomand cu încredere!",
    image: "/images/testimonials/jake-nackos-IF9TK5Uy-KI-unsplash.jpg",
  },
  {
    name: "Cristina Munteanu",
    role: "Proprietar de câine",
    quote:
      "Clinica este impecabil curată, personalul prietenos, iar programările se respectă. O experiență excelentă de fiecare dată.",
    image: "/images/testimonials/litoon-dev-EChJc34zNbw-unsplash.jpg",
  },
  {
    name: "Radu Georgescu",
    role: "Proprietar de pisică",
    quote:
      "Am apreciat transparența în privința costurilor și faptul că ne-au ținut la curent în fiecare etapă a tratamentului.",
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

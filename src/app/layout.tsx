import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clinica Veterinara Familiei | București",
  description:
    "Clinica veterinara de familie in Bucuresti. Consultatii, vaccinari, chirurgie si ingrijire completa pentru animalele tale de companie.",
  openGraph: {
    title: "Clinica Veterinara Familiei",
    description: "Ingrijire veterinara profesionala pentru intreaga familie.",
    locale: "ro_RO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className="bg-white text-navy-900 antialiased">{children}</body>
    </html>
  );
}

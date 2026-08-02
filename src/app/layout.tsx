import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Family Veterinary Clinic | Bucharest",
  description:
    "Family veterinary clinic in Bucharest. Consultations, vaccinations, surgery, and complete care for your pets.",
  openGraph: {
    title: "Family Veterinary Clinic",
    description: "Professional veterinary care for the whole family.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-navy-900 antialiased">{children}</body>
    </html>
  );
}

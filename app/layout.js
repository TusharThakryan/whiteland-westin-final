import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: "Whiteland Westin Residences | Sector 103, Gurugram — 3 & 4 BHK from ₹7 Cr*",
  description:
    "India's first standalone Westin-branded residence. Ultra-luxury 3 & 4 BHK homes by Whiteland Corporation, operated by Marriott International, on Dwarka Expressway, Sector 103, Gurugram. Book a free site visit.",
  keywords:
    "Whiteland Westin Residences, Sector 103 Gurugram, Westin branded residences, Dwarka Expressway luxury apartments, Whiteland Corporation, Marriott branded residences India",
  openGraph: {
    title: "Whiteland Westin Residences | Sector 103, Gurugram",
    description:
      "India's first standalone Westin-branded residence — 3 & 4 BHK ultra-luxury homes from ₹7 Cr*. Book a free site visit.",
    images: [
      "https://whitecollarrealty.com/admin/assets/residential_property/whiteland-westin-residences/20260612174006_slider_image_1_whiteland_westin_residences.webp",
    ],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body className="bg-parchment font-body text-ink-800 antialiased">{children}</body>
    </html>
  );
}

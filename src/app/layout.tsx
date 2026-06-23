import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Panchakattu Dosa | Authentic Rayalaseema Dosa in Begumpet, Hyderabad",
  description:
    "Experience premium South Indian dining at Panchakattu Dosa in Begumpet, Hyderabad. Offering ghee-rich dosas, fluffy idlis, and traditional Rayalaseema specialties.",
  openGraph: {
    title: "Panchakattu Dosa",
    description: "Experience authentic Rayalaseema cuisine at Panchakattu Dosa in Begumpet, Hyderabad.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

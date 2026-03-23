import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "The Groom Room | Premium Barbershop in Chicago",
  description: "Chicago's premier barbershop. Expert fades, classic cuts, and hot towel shaves. Book your appointment online. Walk-ins welcome.",
  keywords: "barbershop Chicago, fade haircut, best barber near me, hot towel shave Chicago",
  openGraph: {
    title: "The Groom Room — Premium Barbershop in Chicago",
    description: "Expert fades, classic cuts, and hot towel shaves. Book your appointment today.",
    url: "https://the-groom-room.vercel.app",
    siteName: "The Groom Room",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BarberShop",
              "name": "The Groom Room",
              "description": "Premium barbershop in Chicago offering expert fades, classic cuts, beard grooming, and hot towel shaves.",
              "url": "https://the-groom-room.vercel.app",
              "telephone": "+1-773-555-0321",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "1847 N Milwaukee Ave",
                "addressLocality": "Chicago",
                "addressRegion": "IL",
                "postalCode": "60647",
                "addressCountry": "US"
              },
              "openingHours": [
                "Tu-Fr 09:00-19:00",
                "Sa 08:00-17:00",
                "Su 10:00-15:00"
              ],
              "areaServed": "Chicago, IL"
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

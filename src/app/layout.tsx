import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { PageTransition } from "@/components/providers/page-transition";
import { CursorProvider } from "@/components/cursor/cursor-context";
import { CustomCursor } from "@/components/cursor/custom-cursor";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Preloader } from "@/components/layout/preloader";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://svgrealty.in"),
  title: {
    default: "SVG Realty — Building Tomorrow's Landmarks",
    template: "%s — SVG Realty",
  },
  description:
    "SVG Realty (Shri Vinayaka Group) is a trusted real estate developer in Greater Noida, delivering premium commercial, retail and residential landmarks — On Time, Every Time.",
  keywords: [
    "SVG Realty",
    "Shri Vinayaka Group",
    "Greater Noida real estate",
    "premium commercial developer India",
    "SVG Town Square",
  ],
  openGraph: {
    title: "SVG Realty — Building Tomorrow's Landmarks",
    description:
      "A premium real estate developer in Greater Noida delivering landmark commercial, retail and residential developments — On Time, Every Time.",
    url: "https://svgrealty.in",
    siteName: "SVG Realty",
    images: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SVG Realty — Building Tomorrow's Landmarks",
    description: "Premium real estate developer in Greater Noida. On Time. Every Time.",
    images: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body className="bg-paper text-ink">
        <script
          dangerouslySetInnerHTML={{
            __html: "if('scrollRestoration' in history){history.scrollRestoration='manual';}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "SVG Realty",
              alternateName: "Shri Vinayaka Group",
              url: "https://svgrealty.in",
              telephone: "+91-80-1020-7777",
              email: "marketing@svrt.in",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Greater Noida",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <CursorProvider>
          <SmoothScrollProvider>
            <Preloader />
            <CustomCursor />
            <Navbar />
            <PageTransition>
              <main>{children}</main>
              <Footer />
            </PageTransition>
          </SmoothScrollProvider>
        </CursorProvider>
      </body>
    </html>
  );
}

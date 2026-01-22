import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ScreenMaker - App Store Graphics in Minutes",
  description: "Free screenshot generator for Play Store & App Store. Create professional device mockups, feature graphics, and app icons without design skills.",
  keywords: ["app store screenshots", "play store graphics", "app mockups", "screenshot generator", "feature graphic", "app icon maker"],
  openGraph: {
    title: "ScreenMaker - App Store Graphics in Minutes",
    description: "Free screenshot generator for Play Store & App Store",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScreenMaker - App Store Graphics in Minutes",
    description: "Free screenshot generator for Play Store & App Store",
  },
};
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bakeandbloom.lk"),
  title: "Bake & Bloom | Premium Homemade Brownies",
  description: "Freshly baked homemade brownies crafted from premium ingredients and delivered straight to your doorstep. The perfect brownie gift boxes for any occasion.",
  keywords: "homemade brownies, brownies in Sri Lanka, brownie gift boxes, fresh brownies delivery, chocolate brownies, Bake & Bloom brownies, Colombo desserts",
  openGraph: {
    title: "Bake & Bloom | Premium Homemade Brownies",
    description: "Freshly baked homemade brownies crafted from premium ingredients and delivered straight to your doorstep.",
    images: [{ url: "/images/hero_brownie.png", width: 1200, height: 630, alt: "Bake & Bloom Premium Brownies" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

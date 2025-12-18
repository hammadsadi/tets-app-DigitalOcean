import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Agency | Modern Digital Solutions",
  description: "Transform your brand with our cutting-edge digital agency. We specialize in web design, branding, and digital marketing to elevate your business.",
  keywords: ["digital agency", "web design", "branding", "marketing", "creative studio"],
  authors: [{ name: "Creative Agency" }],
  openGraph: {
    title: "Creative Agency | Modern Digital Solutions",
    description: "Transform your brand with our cutting-edge digital agency",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

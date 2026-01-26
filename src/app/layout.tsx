import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import FloatingDock from "@/components/FloatingDock";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RMK Group of Company | 25+ Years of Industrial Excellence",
    template: "%s | RMK Group of Company"
  },
  description: "RMK Group of Company is a diversified global conglomerate specializing in Real Estate, Cinema Production, Legal Consulting, GST Filing, and Social Development. A 25-year legacy built on integrity and professional governance.",
  keywords: ["RMK Group", "RMK Group of Company", "Real Estate Chennai", "RMK Cinema", "Legal Consulting", "GST Filing Chennai", "Rural Development Organization", "RDO", "FILMDO", "Cinema Production South India"],
  authors: [{ name: "RMK Group" }],
  metadataBase: new URL("https://rmkgroupofcompany.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "RMK Group of Company | 25+ Years of Industrial Excellence",
    description: "Global excellence across Real Estate, Cinema Production, Legal Consulting, and social impact initiatives.",
    url: "https://rmkgroupofcompany.com",
    siteName: "RMK Group of Company",
    images: [
      {
        url: "/rmk-logo-full.png", // This will be used by WhatsApp as the preview image
        width: 1200,
        height: 630,
        alt: "RMK Group of Company Official Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RMK Group of Company | 25+ Years of Industrial Excellence",
    description: "RMK Group of Company: Professional excellence in Real Estate, Media, and Industry.",
    images: ["/rmk-logo-full.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-white text-slate-900`}
      >
        {children}
        <FloatingDock />
      </body>
    </html>
  );
}

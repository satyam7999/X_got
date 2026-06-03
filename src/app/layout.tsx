import type { Metadata } from "next";
import { Cinzel, Cinzel_Decorative, Inter } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cinzelDeco = Cinzel_Decorative({
  variable: "--font-cinzel-deco",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "A World of Ice and Fire | Cinematic Game of Thrones Digital Universe",
  description: "An immersive, interactive digital encyclopedia and character archive of Westeros. Explore houses, battles, timelines, and the Iron Throne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cinzelDeco.variable} ${inter.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body>
        {/* Grain Noise Overlay */}
        <div className="noise-overlay" />
        
        {/* Main Immersive Layout */}
        <div style={{ position: "relative", zIndex: 10 }}>
          {children}
        </div>
      </body>
    </html>
  );
}

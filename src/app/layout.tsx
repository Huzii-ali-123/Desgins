import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "20 Design Movements // Interactive Movement Showcase",
  description: "An uncompromising interactive exploration of 20 distinct design movements, from Swiss Modernism to Cyberpunk, Aurora to Y2K.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bangers&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,700;1,6..96,400&family=Bungee&family=Caveat:wght@400;600;700&family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600;700;900&family=Kalam:wght@300;400;700&family=Orbitron:wght@400;600;900&family=Permanent+Marker&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Plus+Jakarta+Sans:wght@300;400;600;800&family=Press+Start+2P&family=Righteous&family=Sedgwick+Ave&family=Share+Tech+Mono&family=Shrikhand&family=Silkscreen:wght@400;700&family=Space+Mono:wght@400;700&family=Syne:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-black selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

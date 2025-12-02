import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cosmica = localFont({
  src: [
    {
      path: "../public/fonts/CosmicaTrial-Thin-BF668366cf375d3.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-ThinItalic-BF668366cf35a4f.otf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Light-BF668366ced1a3a.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-LightItalic-BF668366cef3c38.otf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Regular-BF668366cef16e8.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-RegularItalic-BF668366cf285f7.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Book-BF668366ce7618c.otf",
      weight: "450",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-BookItalic-BF668366ce8f930.otf",
      weight: "450",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Medium-BF668366cf07718.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-MediumItalic-BF668366cf2b55f.otf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Semibold-BF668366cf3fe43.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-SemiboldItalic-BF668366cf3866c.otf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Bold-BF668366ce590b3.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-BoldItalic-BF668366ce909a3.otf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Extrabold-BF668366ce6d80a.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-ExtraboldItalic-BF668366ced1a3a.otf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaTrial-Heavy-BF668366ce8ee30.otf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaTrial-HeavyItalic-BF668366cedb484.otf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-cosmica",
});

const cosmicaMono = localFont({
  src: [
    {
      path: "../public/fonts/CosmicaMonoTrial-Thin-BF668366ce14b43.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-ThinItalic-BF668366ce0f02a.ttf",
      weight: "100",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Light-BF668366cd59686.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-LightItalic-BF668366cd7a45d.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Regular-BF668366cdce939.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-RegularItalic-BF668366cdb8f09.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Book-BF668366ccd0da2.ttf",
      weight: "450",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-BookItalic-BF668366cd11996.ttf",
      weight: "450",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Medium-BF668366cdb6e9c.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-MediumItalic-BF668366cdbadf5.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Semibold-BF668366ce11782.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-SemiboldItalic-BF668366ce241ca.ttf",
      weight: "600",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Bold-BF668366ccbe2e5.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-BoldItalic-BF668366ccc693b.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Extrabold-BF668366cd20366.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-ExtraboldItalic-BF668366cd20b7e.ttf",
      weight: "800",
      style: "italic",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-Heavy-BF668366cd2a308.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/CosmicaMonoTrial-HeavyItalic-BF668366cd68cf2.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-cosmica-mono",
});

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Generated by create next app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cosmica.variable} ${cosmicaMono.variable} antialiased`}
        cz-shortcut-listen="true"
      >
        {children}
      </body>
    </html>
  );
}

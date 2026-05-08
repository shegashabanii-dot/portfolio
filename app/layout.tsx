import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shega — Graphic & UI/UX Designer",
  description: "Portfolio of Shega Shabani — Graphic Designer & UI/UX specialist crafting living, breathing digital experiences powered by creativity and AI.",
  openGraph: {
    title: "Shega — Graphic & UI/UX Designer",
    description: "Crafting living, breathing digital experiences powered by creativity and AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

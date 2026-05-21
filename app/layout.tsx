import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

import { Navbar } from "@/components/shared/Navbar";

export const metadata: Metadata = {
  title: "Brain Games Arena | Futuristic Learning",
  description: "A futuristic AI-powered kids learning universe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark antialiased`}>
      <body className="min-h-screen bg-background text-foreground flex flex-col font-sans overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
        <Navbar />
        <div className="pt-14 sm:pt-16 pb-16 sm:pb-0 flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

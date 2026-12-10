import Navigation from "./components/navigation/Navigation";
import Footer from "./components/shared/Footer";

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Connor Fitzsimmons",
  description: "Full-stack engineer creating intuitive, user-focused web applications."
}

metadata.icons = {
  icon: '/favicon.svg',
  apple: { url: '/apple-icon', sizes: '180x180', type: 'image/png' }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="antialiased">
        <Navigation/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}

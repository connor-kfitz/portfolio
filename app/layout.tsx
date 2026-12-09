import Navigation from "./components/navigation/Navigation";
import Footer from "./components/shared/Footer";

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { themeInitScript } from "./lib/theme";

import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300","400","500","600","700","800"]
});

const jetbrains = JetBrains_Mono({
  variable: "--font-geist-mono",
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }}/>
      </head>
      <body
        className={`${inter.variable} ${jetbrains.variable} antialiased`}
      >
        <Navigation/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}

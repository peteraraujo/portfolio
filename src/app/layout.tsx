import type {Metadata, Viewport} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import React from "react";
import "./globals.css";
import AuroraBackground from "@/components/backgrounds/AnimatedBackground";
import Menu from "@/components/nav/menu/Menu";
import Footer from "@/components/nav/footer/FooterCore";
import {ThemeProvider} from "@/context/ThemeContext";
import {SITE_DESCRIPTION, SITE_NAME} from "@/utils/consts/Consts";

// Fonts
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
    display: "swap",
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
    display: "swap",
});

// Scripts
const noFlashThemeScript = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  } catch (e) {}
})();
`;

// Metadata
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
};

export const metadata: Metadata = {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    icons: {
        icon: "/favicon/favicon.svg",
    },
};

// Layout
export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            suppressHydrationWarning
            className="bg-gradient-to-tr from-background-gradient-from to-background-gradient-to"
        >
        <head>
            <script dangerouslySetInnerHTML={{__html: noFlashThemeScript}}/>
        </head>
        <body
            className={`relative min-h-screen ${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        <ThemeProvider>
            <AuroraBackground className="fixed inset-0 -z-10"/>
            <Menu/>
            {children}
            <Footer/>
        </ThemeProvider>
        </body>
        </html>
    );
}

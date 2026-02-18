"use client";
import { Asap, Geist, Geist_Mono, Inter, Nunito_Sans } from "next/font/google";
import 'react-phone-input-2/lib/style.css';
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import seabackground from '../../public/images/seabackground.jpg';
import Head from 'next/head';
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import { RECAPTCHA_SITE_KEY } from "@/libs/api/const";
// Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
const nunito = Nunito_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito',
});
const asap = Asap({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-asap',
});

// RootLayout component
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [queryClient] = useState(() => new QueryClient());
  const pathname = usePathname();
  const [bgStyle, setBgStyle] = useState({});

  useEffect(() => {
    if (pathname.startsWith("/blockchain")) {
      setBgStyle({
        backgroundImage: `url("https://openseacap.com/public/images/blockchains/bcbackground.jpg")`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      });
    } else if (pathname.startsWith("/mtht")) {
      setBgStyle({
        backgroundImage: `unset`,
        background: "linear-gradient(to bottom, oklch(50% 0.2 250), oklch(20% 0.2 250))",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      });
    } else if (pathname.startsWith("/user/profile") || pathname.startsWith("/user/swap")) {
      setBgStyle({
        backgroundImage: `unset`,
        background: "#08155e",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      });
    }
    else {
      setBgStyle({
        backgroundImage: `url(${seabackground.src})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      });
    }
  }, [pathname]);

  return (
    <html lang="en" className="bg-bottom bg-no-repeat bg-cover bg-[#0f3ea8] min-h-screen" style={bgStyle}>
      <head>
        <title>Openseacap | Mermaid Treasure Hunt Token</title>
        <meta name="description" content="Embark on a thrilling journey with Mermaid Treasure Hunt Token — a blockchain-powered adventure where exploration meets rewards. Discover the treasures beneath the digital sea." />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mermaid Treasure Hunt Token" />
        <meta property="og:description" content="Join the Mermaid Treasure Hunt Token adventure – explore, earn, and dive into a world of digital treasures on the blockchain." />
        <meta property="og:url" content="https://openseacap.com/" />
        <meta property="og:site_name" content="OpenSeaCap" />
        <meta property="og:image" content="https://openseacap.com/images/og-image.png" />
        <meta property="og:image:secure_url" content="https://openseacap.com/images/og-image.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mermaid Treasure Hunt Token" />
        <meta name="twitter:description" content="Join the Mermaid Treasure Hunt adventure – earn tokens as you explore the blockchain ocean." />
        <meta name="twitter:image" content="https://openseacap.com/images/og-image.png" />
        <meta name="twitter:url" content="https://openseacap.com/" />
      </head>

      <body className={`${geistSans.variable} ${geistMono.variable} antialiased pb-24 max-w-[1000px] mx-auto`}>
        <Suspense fallback={null}>
          <GoogleReCaptchaProvider
            reCaptchaKey={RECAPTCHA_SITE_KEY}
            scriptProps={{
              async: true,
              defer: true,
              appendTo: "head",
            }}
          >
            <QueryClientProvider client={queryClient}>
              {children}
              <Toaster position="top-right" />
            </QueryClientProvider>
          </GoogleReCaptchaProvider>
        </Suspense>
      </body>
    </html>
  );
}

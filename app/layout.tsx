import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});


export const metadata: Metadata = {
  metadataBase: new URL("https://tgmath.org"),

  title: {
    default: "TGMath | AI, Machine Learning & Technology Innovation Hub",
    template: "%s | TGMath",
  },

  description:
    "TGMath AI Centre of Excellence is a not-for-profit organization established by the Government of Telangana. We empower AI-first startups, foster innovation, enable collaboration, and accelerate AI adoption across industries.",

  applicationName: "TGMath",

  keywords: [
    "TGMath",
    "TG MATH",
    "Artificial Intelligence",
    "Machine Learning",
    "AI Innovation",
    "AI Startups",
    "T-Hub",
    "Telangana AI",
  ],

  openGraph: {
    title: "TGMath | AI, Machine Learning & Technology Innovation Hub",
    description:
      "Empowering AI-first startups, innovation and AI adoption across industries.",
    url: "https://tgmath.org",
    siteName: "TGMath",
    locale: "en_IN",
    type: "website",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TG MATH AI Centre of Excellence",
  "alternateName": ["TGMath", "TG MATH"],
  "url": "https://tgmath.org",
  "description":
    "TG MATH AI Centre of Excellence is a not-for-profit organization established by the Government of Telangana to empower AI-first startups, encourage innovation and accelerate AI adoption.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}


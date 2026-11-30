import type React from "react"
import type { Metadata, Viewport } from "next"
import { DM_Sans, JetBrains_Mono, Newsreader } from "next/font/google"
import { profile } from "@/lib/profile"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
})

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
})

const title = `${profile.name}: ${profile.role}, ${profile.org} (Madrid)`
const description =
  "Securities regulator and data & AI practitioner. Assistant General Manager at SEBI, on secondment to IOSCO in Madrid as Policy Advisor & Data Analyst. Builds SupTech and LLM systems for financial supervision."

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Manoj Arora",
    "IOSCO",
    "SEBI",
    "SupTech",
    "RegTech",
    "securities regulation",
    "data analyst",
    "policy advisor",
    "LLM",
    "financial supervision",
    "Madrid",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    title,
    description,
    type: "profile",
    locale: "en_GB",
    images: [{ url: profile.photo, width: 762, height: 762, alt: profile.name }],
  },
  twitter: { card: "summary", title, description, images: [profile.photo] },
}

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: [
    { "@type": "Organization", name: profile.orgLong, alternateName: profile.org },
    { "@type": "GovernmentOrganization", name: "Securities and Exchange Board of India", alternateName: "SEBI" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Madrid", addressCountry: "ES" },
  alumniOf: ["Amity University", "Gujarat Technological University", "Indian Institute of Banking & Finance"],
  knowsLanguage: ["English", "Hindi", "Gujarati", "Punjabi", "Malayalam", "Spanish"],
  sameAs: [profile.linkedin, profile.github],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${newsreader.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/config/profile";
import { PersonJsonLd } from "@/components/JsonLd";
import StarField from "@/components/StarField";
import CursorParticles from "@/components/CursorParticles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Generative AI Engineer specializing in LLMs, RAG pipelines, real-time voice AI (LiveKit · Twilio · WebRTC), and multi-agent systems (LangGraph · AutoGen). Building scalable AI products with FastAPI, Next.js, GCP, and AWS. Based in Gurugram · Open to Remote · Immediate Joiner.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Deepakshi Sharma",
    "Generative AI Engineer",
    "AI Engineer",
    "LLM",
    "RAG",
    "LangChain",
    "LangGraph",
    "AutoGen",
    "Multi-Agent Systems",
    "Voice AI",
    "LiveKit",
    "Twilio",
    "WebRTC",
    "Whisper",
    "Dialogflow CX",
    "Gemini",
    "Next.js",
    "FastAPI",
    "Python",
    "ChromaDB",
    "Pinecone",
    "Neo4j",
    "Redis",
    "PostgreSQL",
    "GCP",
    "AWS",
    "Docker",
    "Portfolio",
    "Gurugram",
    "India",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: `${profile.name} — Portfolio`,
    title: `${profile.name} — ${profile.role}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description,
  },
  icons: {
    icon: "/favicon.ico",
  },
  // verification: { google: "TODO-google-site-verification-token" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StarField />
        <CursorParticles />
        {children}
        <PersonJsonLd />
      </body>
    </html>
  );
}

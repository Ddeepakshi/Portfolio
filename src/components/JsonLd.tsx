import { profile } from "@/config/profile";

export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    jobTitle: profile.role,
    worksFor: { "@type": "Organization", name: "sftwtrs.ai" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Chandigarh Group of Colleges, Landran",
    },
    knowsAbout: [
      "Generative AI",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Multi-Agent Systems",
      "LangChain",
      "LangGraph",
      "AutoGen",
      "Voice AI",
      "LiveKit",
      "Twilio",
      "WebRTC",
      "Whisper",
      "Dialogflow CX",
      "Gemini",
      "Python",
      "JavaScript",
      "TypeScript",
      "FastAPI",
      "Next.js",
      "ChromaDB",
      "Pinecone",
      "Neo4j",
      "Redis",
      "PostgreSQL",
      "Google Cloud Platform",
      "Amazon Web Services",
      "Docker",
    ],
    sameAs: [profile.socials.github, profile.socials.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

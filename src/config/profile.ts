export const profile = {
  name: "Deepakshi Sharma",
  role: "Generative AI Engineer | LLM • RAG • Voice AI",
  headline: "Generative AI Engineer",
  tagline:
    "Building scalable AI products using LLMs, multi-agent systems, and real-time voice pipelines.",
  email: "deepakshis21@gmail.com",
  phone: "+91-8307603015",
  location: "Gurugram, India",
  availability: "Open to Remote · Immediate Joiner",
  available: true,

  socials: {
    github: "https://github.com/Ddeepakshi",
    linkedin: "https://www.linkedin.com/in/deepakshi-sharma-865068270",
  },

  highlights: [
    { value: "7+", label: "AI projects shipped" },
    { value: "Production", label: "Voice AI · RAG · Multi-Agent" },
    { value: "~50%", label: "LLM inference cost reduction" },
    { value: "GCP · AWS", label: "Multi-cloud deployment" },
  ],

  // TODO: drop a real PDF at public/Deepakshi-Sharma-Resume.pdf and switch this to "/Deepakshi-Sharma-Resume.pdf"
  resumeUrl: null as string | null,

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export function gmailComposeUrl(
  to: string,
  subject = "",
  body = ""
): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
    ...(subject ? { su: subject } : {}),
    ...(body ? { body } : {}),
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

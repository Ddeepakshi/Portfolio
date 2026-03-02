# Deepakshi Sharma — Portfolio

A modern, responsive personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**. Showcases my work as an AI Engineer & Full-Stack Developer.

## Live Sections

- **Home** — Animated hero with gradient text and call-to-action
- **About** — Background, education (B.Tech in CS — AI & Data Science), and introduction
- **Skills** — Animated progress bars for Python/AI/ML, RAG/LangChain, Voice AI/WebRTC, Backend, React/Next.js, Cloud, Databases, Docker/CI-CD
- **Projects** — Featured work including RAG-Based Enterprise Knowledge Platform, AutoGenAI (Multi-Agent App Generator), and PDFMind (AI Knowledge System)
- **Experience** — Professional timeline at sftwrs.ai as AI Research Engineer (Team Lead)
- **Services** — AI & LLM Solutions, Voice AI Systems, Full-Stack Development, Backend & API Design, Cloud & DevOps, Automation Pipelines
- **Contact** — Form powered by Formspree with validation and toast notifications

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Montserrat, Poppins, Playfair Display (Google Fonts via `next/font`) |
| Contact Form | Formspree |

## Features

- Dark / Light mode toggle with full theme support
- Fully responsive design (mobile menu with smooth transitions)
- Smooth scroll navigation between sections
- Animated skill bars, project cards, and section reveals
- Contact form with client-side validation and success feedback
- Clean, minimal aesthetic with glassmorphism effects

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Ddeepakshi/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── public/              # Static assets (SVGs, favicon)
├── src/
│   └── app/
│       ├── layout.tsx   # Root layout with metadata & fonts
│       ├── page.tsx     # Main portfolio page (all sections)
│       ├── globals.css  # Tailwind imports & CSS variables
│       └── favicon.ico
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Deployment

This project can be deployed on [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any platform that supports Next.js.

## Author

**Deepakshi Sharma**
AI Engineer & Full-Stack Developer

- [GitHub](https://github.com/Ddeepakshi)
- [LinkedIn](https://linkedin.com/in/deepakshi-sharma)

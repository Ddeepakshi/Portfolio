"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Menu,
  MoveDown,
  X,
  Sun,
  Moon,
  Linkedin,
  Github,
  Send,
  CheckCircle2,
  Phone,
  MapPin,
  Code,
  Database,
  Shield,
  Layers,
  Server,
} from "lucide-react";
import { Montserrat, Poppins, Playfair_Display } from "next/font/google";
import { profile, gmailComposeUrl } from "@/config/profile";

const Hero3D = dynamic(() => import("@/components/Hero3D"), {
  ssr: false,
  loading: () => <div className="w-full h-full" aria-hidden />,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
});

interface Project {
  id: string;
  title: string;
  category: string;
  description: string[];
  link?: string;
  duration: string;
  featured?: boolean;
  tags?: string[];
}

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  number: string;
}

interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  location: string;
  responsibilities: string[];
}

interface Skill {
  name: string;
  percentage: number;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [toast, setToast] = useState({ visible: false, message: "", type: "" });
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSuccess, setFormSuccess] = useState(false);
  const controls = useAnimation();

  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const showToast = (message: string, type: string = "info") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ visible: false, message: "", type: "" }), 3000);
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  const handleContactChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (value.trim() !== "") {
      setFormErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateEmail = (email: string) => {
    const re =
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    const newErrors = { name: "", email: "", subject: "", message: "" };

    if (contactForm.name.trim() === "") {
      newErrors.name = "Name is required";
      valid = false;
    }

    if (contactForm.email.trim() === "") {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!validateEmail(contactForm.email)) {
      newErrors.email = "Please enter a valid email";
      valid = false;
    }

    if (contactForm.subject.trim() === "") {
      newErrors.subject = "Subject is required";
      valid = false;
    }

    if (contactForm.message.trim() === "") {
      newErrors.message = "Message is required";
      valid = false;
    }

    setFormErrors(newErrors);

    if (valid) {
      const form = document.createElement("form");
      form.action = "https://formspree.io/f/xleqrrjq";
      form.method = "POST";
      form.style.display = "none";

      Object.entries(contactForm).forEach(([key, value]) => {
        const input = document.createElement("input");
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);

      setFormSuccess(true);
      showToast("Your message has been sent successfully!", "success");

      setTimeout(() => {
        setFormSuccess(false);
        setContactForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }, 2000);
    }
  };

  const services: Service[] = [
    {
      id: "ai-llm",
      title: "AI & LLM Solutions",
      description:
        "Building production-grade RAG systems, autonomous agents, and fine-tuning LLMs (GPT-4, Llama) for specific enterprise use cases.",
      icon: <Code size={24} />,
      number: "01",
    },
    {
      id: "voice-ai",
      title: "Voice AI Systems",
      description:
        "Developing real-time, low-latency voice assistants using LiveKit and WebRTC to enable natural, conversational user interactions.",
      icon: <Phone size={24} />,
      number: "02",
    },
    {
      id: "fullstack",
      title: "Full-Stack Development",
      description:
        "Creating scalable web applications with Next.js, React, and robust backends using FastAPI/Python, tailored to business needs.",
      icon: <Layers size={24} />,
      number: "03",
    },
    {
      id: "backend-api",
      title: "Backend & API Design",
      description:
        "Designing high-performance RESTful APIs, Microservices, and WebSocket architectures for seamless data communication.",
      icon: <Server size={24} />,
      number: "04",
    },
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      description:
        "Deploying secure, scalable applications on AWS/GCP using Docker and CI/CD pipelines to ensure reliability and uptime.",
      icon: <Shield size={24} />,
      number: "05",
    },
    {
      id: "automation",
      title: "Automation Pipelines",
      description:
        "Engineered automated workflows and data extraction pipelines to reduce operational costs and increase efficiency.",
      icon: <Database size={24} />,
      number: "06",
    },
  ];

  const projects: Project[] = [
    {
      id: "voice-calling-assistant",
      title: "AI Voice Calling Assistant",
      category: "Flagship · Voice AI Platform",
      duration: "2025",
      featured: true,
      tags: [
        "Python",
        "FastAPI",
        "LiveKit",
        "Twilio",
        "Redis",
        "Supabase",
        "LangChain",
      ],
      // TODO: add real GitHub repo or live demo URL
      description: [
        "Built a real-time AI voice calling system supporting inbound and outbound automation using a multi-agent architecture.",
        "Developed a WhatsApp AI agent for conversational interactions across customer touchpoints.",
        "Built a campaign system to manage large-scale calling workflows with concurrency and billing controls.",
        "Implemented RAG for context-aware conversations grounded in customer knowledge bases.",
        "Designed low-latency real-time communication using LiveKit; integrated Twilio + telephony APIs for scalable calling.",
        "Impact: automated calling workflows end-to-end, significantly reduced manual effort, shipped a production-ready system.",
      ],
    },
    {
      id: "ai-task-manager",
      title: "AI Task Manager — Multi-Agent System",
      category: "Multi-Agent · Voice + LangGraph",
      duration: "2025",
      featured: true,
      tags: ["LangGraph", "FastAPI", "Next.js", "Firebase"],
      description: [
        "Developed a multi-agent AI system to manage tasks via natural language and voice interaction.",
        "Built specialized agents for task creation, tracking, and completion with hand-off via LangGraph workflows.",
        "Integrated voice interaction for hands-free task management; enabled real-time updates and live task monitoring.",
        "Impact: reduced manual task-management effort by ~40%.",
      ],
    },
    {
      id: "chat-with-pdf",
      title: "Chat with PDF — RAG System",
      category: "RAG · Document Intelligence",
      duration: "2024",
      featured: true,
      tags: ["Python", "LangChain", "ChromaDB", "PyMuPDF"],
      description: [
        "Built an end-to-end RAG-based document Q&A system with PDF parsing, chunking, embeddings, and retrieval.",
        "Created an embedding pipeline backed by a vector database (ChromaDB) for context-aware answers.",
        "Designed a full-stack interface for user interaction over uploaded documents.",
        "Impact: improved document search and retrieval accuracy versus keyword baselines.",
      ],
    },
    {
      id: "audio-qa-automation",
      title: "LLM Audio QA Automation",
      category: "Speech + LLM · Pipeline Automation",
      duration: "2024",
      tags: ["Whisper", "LLM", "FastAPI"],
      description: [
        "Developed an AI system to process audio files and extract structured insights end-to-end.",
        "Converted speech to text using Whisper ASR; applied LLMs for question–answer extraction.",
        "Generated structured reports automatically from raw audio inputs.",
        "Impact: automated previously manual audio-analysis workflows.",
      ],
    },
    {
      id: "conversational-ai-dialogflow",
      title: "Conversational AI (Dialogflow CX)",
      category: "Conversational AI · Multi-Agent",
      duration: "2024",
      tags: ["Dialogflow CX", "Gemini", "LLM"],
      description: [
        "Built a multi-agent conversational AI system with agents for chat, task assignment, and tracking.",
        "Integrated RAG for memory and long-context grounding across conversations.",
        "Created structured workflows for user engagement and intent routing.",
      ],
    },
    {
      id: "llm-cost-optimization",
      title: "LLM Cost Optimization",
      category: "LLMOps · Inference Efficiency",
      duration: "2024",
      tags: ["Prompt Engineering", "Model Routing", "LLMOps"],
      description: [
        "Optimized LLM performance and reduced inference cost across production workloads.",
        "Applied prompt optimization, response caching, and model selection / routing.",
        "Reduced token usage and latency on common request paths.",
        "Impact: achieved ~50% cost reduction.",
      ],
    },
    {
      id: "sales-prediction",
      title: "Sales Prediction Model",
      category: "Classical ML · Forecasting",
      duration: "2024",
      tags: ["Python", "scikit-learn", "Pandas"],
      description: [
        "Built an ML model to predict store sales using historical data.",
        "Performed data preprocessing and feature engineering on retail time-series data.",
        "Applied ML algorithms for prediction and evaluated model performance against baselines.",
      ],
    },
  ];

  const experiences: Experience[] = [
    {
      id: "ai-engineer",
      title: "AI Engineer",
      company: "sftwtrs.ai",
      duration: "Feb 2025 – Present",
      location: "Gurugram, India",
      responsibilities: [
        "Built real-time conversational AI systems for inbound and outbound voice automation.",
        "Designed voice AI pipelines using LiveKit + Twilio with low-latency real-time communication.",
        "Developed RAG-based systems for context-aware conversations grounded in customer knowledge bases.",
        "Owned scalable backend systems handling concurrency, billing, and agent workflows.",
        "Worked across cloud deployment on GCP and AWS for production AI services.",
      ],
    },
  ];

  const skills: Skill[] = [
    { name: "Python / JavaScript / TypeScript", percentage: 95 },
    { name: "LLM · RAG · NLP", percentage: 92 },
    { name: "LangChain · LangGraph · AutoGen", percentage: 90 },
    { name: "Voice AI · WebRTC · LiveKit · Twilio", percentage: 88 },
    { name: "FastAPI · Backend Systems", percentage: 90 },
    { name: "React · Next.js", percentage: 82 },
    { name: "Vector DBs (Chroma · Pinecone) · Neo4j · Redis · Postgres", percentage: 85 },
    { name: "GCP · AWS · Docker · CI/CD", percentage: 80 },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        controls.start({ opacity: 1, y: 0 });
      } else {
        controls.start({ opacity: 0, y: 50 });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);

  const mainBgClass = darkMode
    ? "bg-black text-white"
    : "bg-white text-gray-900";

  const navBgClass = darkMode
    ? "bg-black/80 backdrop-blur-md border-b border-gray-800"
    : "bg-white/80 backdrop-blur-md border-b border-gray-200";

  const cardBgClass = darkMode
    ? "bg-gradient-to-br from-gray-900/60 to-black/60 backdrop-blur-md border border-white/10"
    : "bg-gradient-to-br from-gray-100 to-white/90 backdrop-blur-md border border-gray-200";

  const buttonClass = darkMode
    ? "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:border-white/40"
    : "bg-black/10 backdrop-blur-md border border-black/20 text-gray-900 hover:border-black/40";

  const inputClass = darkMode
    ? "bg-gray-900/50 border border-gray-700 text-white placeholder-gray-500 focus:border-purple-500"
    : "bg-gray-100/50 border border-gray-300 text-gray-800 placeholder-gray-400 focus:border-purple-500";

  const borderClass = darkMode ? "border-gray-800" : "border-gray-200";

  const subtextClass = darkMode ? "text-gray-400" : "text-gray-600";

  const gradientTextClass = darkMode
    ? "bg-gradient-to-r from-pink-500 to-purple-600 text-transparent bg-clip-text"
    : "bg-gradient-to-r from-indigo-600 to-purple-700 text-transparent bg-clip-text";

  return (
    <main
      className={`${montserrat.variable} ${poppins.variable} ${playfair.variable} font-sans ${mainBgClass} min-h-screen overflow-x-hidden relative transition-colors duration-300`}
    >
      {darkMode ? (
        <div className="fixed inset-0 bg-black z-0 pointer-events-none">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900 via-black to-black"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80"></div>
        </div>
      ) : (
        <div className="fixed inset-0 bg-white z-0 pointer-events-none">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-200 via-white to-white"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/80"></div>
        </div>
      )}

      <nav
        className={`fixed top-0 left-0 right-0 ${navBgClass} z-50 px-4 md:px-12 py-6 flex justify-between items-center transition-colors duration-300`}
      >
        <div className="hidden md:flex space-x-8">
          <button
            onClick={() => scrollToSection(homeRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection(aboutRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection(skillsRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection(projectsRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection(experienceRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            Experience
          </button>
          <button
            onClick={() => scrollToSection(servicesRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection(contactRef)}
            className={`text-md ${darkMode
              ? "text-gray-300 hover:text-white"
              : "text-gray-700 hover:text-black"
              } transition-colors cursor-pointer font-medium`}
          >
            Contact
          </button>
        </div>

        <div className="flex items-center">
          <span className={`text-2xl font-bold ${gradientTextClass}`}>
            Deepakshi Sharma
          </span>
        </div>

        <div className="flex items-center space-x-6">
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full cursor-pointer ${darkMode
              ? "bg-gray-800 text-yellow-400"
              : "bg-gray-200 text-gray-800"
              } transition-all`}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="hidden md:flex items-center space-x-2">
            <Mail
              size={16}
              className={darkMode ? "text-pink-400" : "text-purple-600"}
            />
            <span className={`text-md ${gradientTextClass} font-medium`}>
              {profile.email}
            </span>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden fixed top-20 left-0 right-0 ${darkMode ? "bg-black/95" : "bg-white/95"
              } backdrop-blur-md z-50 p-6 border-b ${borderClass}`}
          >
            <div className="flex flex-col space-y-6">
              <button
                onClick={() => scrollToSection(homeRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection(aboutRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection(skillsRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection(projectsRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection(experienceRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection(servicesRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection(contactRef)}
                className={`text-left cursor-pointer ${darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-black"
                  } font-medium text-lg`}
              >
                Contact
              </button>
              <div className="flex items-center space-x-2 pt-4 border-t border-gray-800">
                <Mail
                  size={16}
                  className={darkMode ? "text-pink-400" : "text-purple-600"}
                />
                <span className={`text-sm ${gradientTextClass} font-medium`}>
                  {profile.email}
                </span>
              </div>
              <div className="flex space-x-4 pt-2">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${darkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-black"
                    } cursor-pointer transition-colors`}
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${darkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-black"
                    } cursor-pointer transition-colors`}
                >
                  <Github size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        ref={homeRef}
        className="relative z-10 pt-32 md:pt-40 pb-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden lg:block opacity-60"
        >
          <Hero3D />
        </div>
        <div className="relative flex flex-col md:space-y-24">
          <div className="flex items-center flex-col gap-24 md:gap-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${darkMode
                    ? "bg-green-500/15 text-green-300 border border-green-500/30"
                    : "bg-green-100 text-green-700 border border-green-200"
                    }`}
                  title="Open to opportunities"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  Open to roles · Available immediately
                </span>
              </div>
              <div
                className={`inline-flex flex-wrap items-center gap-2 px-4 py-1 rounded-full ${darkMode ? "bg-white/10" : "bg-black/5"
                  } backdrop-blur-sm text-sm font-medium mb-6`}
              >
                <span className={gradientTextClass}>{profile.role}</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-semibold tracking-tighter">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  HI
                  <span className="inline-block ml-1 overflow-hidden">
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        delay: 0.4,
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "mirror",
                      }}
                      className={`inline-block ${darkMode ? "text-pink-500" : "text-purple-600"
                        }`}
                    >
                      ||||||||
                    </motion.span>
                  </span>{" "}
                  THERE
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  I&apos;M DEEPAKSHI
                </motion.span>
                <br />
                <div className="relative h-[1.2em]">
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`${gradientTextClass} absolute`}
                    style={{ fontWeight: 700 }}
                    key="genai"
                    animate={{
                      opacity: [1, 0, 0, 1],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      repeatType: "loop",
                      times: [0, 0.4, 0.6, 1],
                    }}
                  >
                    AI ENGINEER
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`${gradientTextClass} absolute`}
                    style={{ fontWeight: 700 }}
                    key="voice"
                    animate={{
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      repeatType: "loop",
                      times: [0, 0.4, 0.6, 1],
                    }}
                  >
                    FULL STACK
                  </motion.span>
                </div>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  DEVELOPER
                </motion.span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full"
            >
              {profile.highlights.map((h) => (
                <div
                  key={h.label}
                  className={`${cardBgClass} rounded-2xl px-5 py-4`}
                >
                  <div
                    className={`text-2xl md:text-3xl font-semibold ${gradientTextClass}`}
                  >
                    {h.value}
                  </div>
                  <div className={`text-sm ${subtextClass} mt-1`}>
                    {h.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-12 md:space-y-0 md:space-x-32">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="space-y-4"
              >
                <h2 className="text-2xl md:text-4xl font-medium tracking-tight font-display">
                  BUILDING SCALABLE
                  <br />
                  AI PRODUCTS WITH
                  <br />
                  LLMs, MULTI-AGENT
                  <br />
                  SYSTEMS &amp;{" "}
                  <span className={gradientTextClass}>VOICE AI.</span>
                </h2>

                <div className="flex flex-wrap gap-3 mt-6">
                  <motion.a
                    href={gmailComposeUrl(
                      profile.email,
                      "Opportunity for Deepakshi"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex cursor-pointer items-center space-x-2 ${darkMode
                      ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                      } rounded-full px-5 py-2 text-md transition-all shadow-lg`}
                  >
                    <Mail size={16} />
                    <span>Hire Me</span>
                  </motion.a>
                  <motion.a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex cursor-pointer items-center space-x-2 ${buttonClass} rounded-full px-5 py-2 text-md transition-all`}
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </motion.a>
                  <motion.a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex cursor-pointer items-center space-x-2 ${buttonClass} rounded-full px-5 py-2 text-md transition-all`}
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </motion.a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="relative"
              >
                <div
                  className={`text-lg ${subtextClass} space-y-4 max-w-md ml-auto`}
                >
                  <p className="font-sans leading-relaxed">
                    AI Engineer shipping production LLM systems, real-time
                    voice AI (LiveKit · Twilio · WebRTC), and multi-agent
                    architectures (LangGraph · AutoGen). Strong in RAG,
                    FastAPI backends, and multi-cloud deployment on GCP and
                    AWS.
                  </p>
                  <div className="flex space-x-4 mt-6 pt-4 border-t border-gray-800">
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${darkMode
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                        } cursor-pointer transition-colors`}
                    >
                      <Linkedin size={20} />
                    </a>
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${darkMode
                        ? "text-gray-400 hover:text-white"
                        : "text-gray-600 hover:text-black"
                        } cursor-pointer transition-colors`}
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
          >
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              onClick={() => scrollToSection(aboutRef)}
              className="cursor-pointer"
            >
              <MoveDown
                className={darkMode ? "text-white/70" : "text-gray-700/70"}
              />
            </motion.div>
          </motion.div>
        </div>
      </section >

      <section
        ref={aboutRef}
        className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <span
              className={`text-sm ${darkMode ? "text-pink-500" : "text-purple-700"
                } font-medium`}
            >
              ABOUT ME
            </span>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mt-2 mb-8">
              <span className={gradientTextClass}>
                Passionate about creating meaningful digital experiences
              </span>
            </h2>

            <div
              className={`${darkMode ? "bg-gray-900/60" : "bg-gray-100"
                } rounded-3xl p-8 mb-8`}
            >
              <div className="flex flex-col md:flex-row gap-8 justify-between">
                <div>
                  <h3 className="text-2xl font-semibold mb-2">21</h3>
                  <p className={subtextClass}>2025 Grad</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">B.Tech</h3>
                  <p className={subtextClass}>CSE (AI & DS)</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2">7.8</h3>
                  <p className={subtextClass}>CGPA</p>
                </div>
              </div>
            </div>

            <p className={`text-lg ${subtextClass} mb-6 leading-relaxed`}>
              I am an AI Engineer with hands-on experience building and
              deploying real-world AI systems using LLMs, RAG pipelines, and
              conversational AI. I specialize in scalable backend systems,
              real-time voice AI, and multi-agent architectures.
            </p>

            <p className={`text-lg ${subtextClass} mb-6 leading-relaxed`}>
              I have shipped production-grade systems involving voice
              automation, document intelligence, and AI-powered workflows —
              with a focus on low latency, cost-efficiency, and developer
              ergonomics.
            </p>

            <p className={`text-lg ${subtextClass} leading-relaxed`}>
              I enjoy solving real-world problems using AI and building systems
              that improve efficiency and reduce manual effort.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: darkMode
                    ? "rgba(255,255,255,0.2)"
                    : "rgba(0,0,0,0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(contactRef)}
                className={`flex cursor-pointer items-center justify-center space-x-2 ${buttonClass} rounded-full px-5 py-2 text-md transition-all`}
              >
                <span>Contact Me</span>
                <ArrowRight size={16} />
              </motion.button>

              {profile.resumeUrl ? (
                <motion.a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: darkMode
                      ? "rgba(255,255,255,0.2)"
                      : "rgba(0,0,0,0.1)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex cursor-pointer items-center justify-center space-x-2 ${darkMode
                    ? "bg-pink-600/20 text-pink-400 border border-pink-600/30"
                    : "bg-purple-100 text-purple-700 border border-purple-200"
                    } rounded-full px-5 py-2 text-md transition-all`}
                >
                  <span>Download Resume</span>
                  <ArrowUpRight size={16} />
                </motion.a>
              ) : (
                <span
                  aria-disabled="true"
                  className={`inline-flex items-center justify-center space-x-2 ${darkMode
                    ? "bg-gray-800/60 text-gray-400 border border-gray-700"
                    : "bg-gray-100 text-gray-500 border border-gray-200"
                    } rounded-full px-5 py-2 text-md cursor-not-allowed select-none`}
                  title="Resume PDF coming soon"
                >
                  <span>Resume — coming soon</span>
                </span>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/2"
          >
            <div className={`${cardBgClass} rounded-3xl p-8 mb-8`}>
              <h3 className="text-2xl font-semibold mb-6">Personal Details</h3>

              <div className="space-y-4">
                <div>
                  <p className={`font-medium ${subtextClass}`}>Email</p>
                  <p className="text-lg">{profile.email}</p>
                </div>
                <div>
                  <p className={`font-medium ${subtextClass}`}>Location</p>
                  <p className="text-lg">{profile.location}</p>
                </div>
                <div>
                  <p className={`font-medium ${subtextClass}`}>Freelance</p>
                  <p className="text-lg">Available</p>
                </div>
              </div>
            </div>

            <div className={`${cardBgClass} rounded-3xl p-8`}>
              <h3 className="text-2xl font-semibold mb-6">
                Hobbies & Interests
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>🏸 Badminton</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>🎧 Music</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>🎬 Movies</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>💻 Coding</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>📚 Reading</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>✈️ Traveling</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>🏊 Swimming</span>
                </div>
                <div
                  className={`px-4 py-3 rounded-xl ${darkMode ? "bg-gray-800/50" : "bg-gray-100"
                    } flex items-center space-x-2`}
                >
                  <span>🎮 Gaming</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        ref={skillsRef}
        className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <span
                className={`text-sm ${darkMode ? "text-pink-500" : "text-purple-700"
                  } font-medium`}
              >
                MY EXPERTISE
              </span>
              <h2 className="text-4xl md:text-7xl font-semibold tracking-tight mt-2">
                <span className={gradientTextClass}>SKILLS</span>
              </h2>
            </div>
            <p className={`text-lg ${subtextClass} mt-4 md:mt-0 max-w-md`}>
              The toolkit I use to ship Gen-AI products: LLMs, RAG, voice AI,
              multi-agent orchestration, and the backend systems behind them.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${cardBgClass} rounded-2xl p-6`}
            >
              <div className="flex justify-between mb-3">
                <span className="font-medium text-lg">{skill.name}</span>
                <span
                  className={`font-medium ${darkMode ? "text-pink-400" : "text-purple-600"
                    }`}
                >
                  {skill.percentage}%
                </span>
              </div>
              <div
                className={`h-3 rounded-full ${darkMode ? "bg-gray-800" : "bg-gray-200"
                  } overflow-hidden`}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  className={`h-full ${darkMode
                    ? "bg-gradient-to-r from-pink-500 to-purple-600"
                    : "bg-gradient-to-r from-indigo-600 to-purple-700"
                    }`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`mt-12 ${cardBgClass} rounded-3xl p-8`}
        >
          <h3 className="text-2xl font-semibold mb-6">Education</h3>

          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-medium">
                B.Tech in Computer Science (AI & Data Science)
              </h4>
              <p className={`${subtextClass} mt-1`}>
                Chandigarh Group of Colleges, Landran, India
              </p>
              <p
                className={`${darkMode ? "text-pink-400" : "text-purple-600"
                  } mt-2`}
              >
                2021 - 2025 | CGPA: 7.8/10 (78%)
              </p>
            </div>
          </div>
        </motion.div>
      </section >

      <section
        ref={projectsRef}
        className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <span
                className={`text-sm ${darkMode ? "text-pink-500" : "text-purple-700"
                  } font-medium`}
              >
                MY PORTFOLIO
              </span>
              <h2 className="text-4xl md:text-7xl font-semibold tracking-tight mt-2">
                <span className={gradientTextClass}>PROJECTS</span>
              </h2>
            </div>
            <p className={`text-lg ${subtextClass} mt-4 md:mt-0 max-w-md`}>
              A curated selection of my best development projects that showcase
              my skills and expertise.
            </p>
          </div>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${cardBgClass} rounded-3xl p-8`}
            >
              <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-2xl md:text-3xl font-semibold">
                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`transition-colors ${darkMode
                            ? "text-white hover:text-pink-400"
                            : "text-black hover:text-purple-700"
                            }`}
                        >
                          {project.title}
                        </a>
                      ) : (
                        <span className={darkMode ? "text-white" : "text-black"}>
                          {project.title}
                        </span>
                      )}
                    </h3>
                    {project.featured && (
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${darkMode
                          ? "bg-pink-500/15 text-pink-300 border border-pink-500/30"
                          : "bg-purple-100 text-purple-700 border border-purple-200"
                          }`}
                      >
                        ★ Featured
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 items-center">
                    <span
                      className={`text-sm ${darkMode ? "text-pink-400" : "text-purple-600"
                        }`}
                    >
                      {project.category}
                    </span>
                    <span className={`text-sm ${subtextClass}`}>
                      • {project.duration}
                    </span>
                  </div>
                </div>
                {project.link && (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className={`mt-4 md:mt-0 ${darkMode
                      ? "text-gray-400 hover:text-white"
                      : "text-gray-600 hover:text-black"
                      } transition-colors`}
                  >
                    <ArrowUpRight size={24} />
                  </motion.a>
                )}
              </div>

              <div className="space-y-3 mb-6">
                {project.description.map((desc, i) => (
                  <p
                    key={i}
                    className={`${subtextClass} text-md leading-relaxed`}
                  >
                    • {desc}
                  </p>
                ))}
              </div>

              {project.tags && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`text-sm ${darkMode
                        ? "bg-gray-800 text-gray-400"
                        : "bg-gray-200 text-gray-600"
                        } px-3 py-1 rounded-full`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <section
        ref={experienceRef}
        className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <span
                className={`text-sm ${darkMode ? "text-pink-500" : "text-purple-700"
                  } font-medium`}
              >
                WORK HISTORY
              </span>
              <h2 className="text-4xl md:text-7xl font-semibold tracking-tight mt-2">
                <span className={gradientTextClass}>EXPERIENCE</span>
              </h2>
            </div>
            <p className={`text-lg ${subtextClass} mt-4 md:mt-0 max-w-md`}>
              Currently working on multi-agent AI systems, voice AI with
              real-time interaction, and advanced RAG pipelines.
            </p>
          </div>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${cardBgClass} rounded-3xl p-8`}
            >
              <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-semibold">{exp.title}</h3>
                  <p
                    className={`text-lg ${darkMode ? "text-pink-400" : "text-purple-600"
                      } mt-1`}
                  >
                    {exp.company}
                  </p>
                </div>
                <span className={`text-md ${subtextClass} mt-2 md:mt-0`}>
                  {exp.duration} | {exp.location}
                </span>
              </div>

              <div className="space-y-3">
                {exp.responsibilities.map((resp, i) => (
                  <p
                    key={i}
                    className={`${subtextClass} text-md leading-relaxed`}
                  >
                    • {resp}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        ref={servicesRef}
        className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <span
                className={`text-sm ${darkMode ? "text-pink-500" : "text-purple-700"
                  } font-medium`}
              >
                WHAT I OFFER
              </span>
              <h2 className="text-4xl md:text-7xl font-semibold tracking-tight mt-2">
                <span className={gradientTextClass}>SERVICES</span>
              </h2>
            </div>
            <p className={`text-lg ${subtextClass} mt-4 md:mt-0 max-w-md`}>
              Bringing ideas to life with full-stack development and scalable
              solutions tailored to your needs.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`${cardBgClass} rounded-3xl p-8 relative overflow-hidden group cursor-pointer`}
            >
              <div
                className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t ${darkMode ? "from-purple-900/20" : "from-purple-100/50"
                  } to-transparent`}
              ></div>
              <div className="space-y-6 relative z-10">
                <div
                  className={`p-4 rounded-2xl ${darkMode ? "bg-pink-500/20" : "bg-purple-100"
                    } inline-block`}
                >
                  <div
                    className={darkMode ? "text-pink-400" : "text-purple-600"}
                  >
                    {service.icon}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p
                    className={`${darkMode ? "text-gray-300" : "text-gray-700"
                      } text-sm`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="flex justify-between items-center">
                  <span
                    className={`${darkMode ? "text-gray-500" : "text-gray-400"
                      } text-2xl font-light`}
                  >
                    {service.number}
                  </span>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className={`${darkMode
                      ? "text-gray-400 group-hover:text-white"
                      : "text-gray-600 group-hover:text-black"
                      } transition-colors`}
                  >
                    <ArrowUpRight size={20} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        ref={contactRef}
        className="relative z-10 py-24 px-4 md:px-12 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <span
                className={`text-sm ${darkMode ? "text-pink-500" : "text-purple-700"
                  } font-medium`}
              >
                GET IN TOUCH
              </span>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mt-2">
                <span className={gradientTextClass}>CONTACT ME</span>
              </h2>
            </div>
            <p className={`text-lg ${subtextClass} mt-4 md:mt-0 max-w-md`}>
              Have a project in mind? Feel free to reach out and let&apos;s
              create something amazing together.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <div className={`${cardBgClass} rounded-3xl p-8`}>
              <h3 className="text-2xl font-semibold mb-8">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-full ${darkMode ? "bg-pink-500/20" : "bg-purple-100"
                      }`}
                  >
                    <Mail
                      size={20}
                      className={darkMode ? "text-pink-400" : "text-purple-600"}
                    />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className={`text-md ${subtextClass}`}>
                      {profile.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-full ${darkMode ? "bg-pink-500/20" : "bg-purple-100"
                      }`}
                  >
                    <Phone
                      size={20}
                      className={darkMode ? "text-pink-400" : "text-purple-600"}
                    />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className={`text-md ${subtextClass}`}>{profile.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-full ${darkMode ? "bg-pink-500/20" : "bg-purple-100"
                      }`}
                  >
                    <MapPin
                      size={20}
                      className={darkMode ? "text-pink-400" : "text-purple-600"}
                    />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className={`text-md ${subtextClass}`}>
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="font-medium mb-4">Connect with me</p>
                <div className="flex space-x-4">
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${darkMode
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-gray-200 hover:bg-gray-300"
                      } p-3 rounded-full cursor-pointer transition-colors`}
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={gmailComposeUrl(profile.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${darkMode
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-gray-200 hover:bg-gray-300"
                      } p-3 rounded-full cursor-pointer transition-colors`}
                    aria-label="Email via Gmail"
                  >
                    <Mail size={18} />
                  </a>
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${darkMode
                      ? "bg-gray-800 hover:bg-gray-700"
                      : "bg-gray-200 hover:bg-gray-300"
                      } p-3 rounded-full cursor-pointer transition-colors`}
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/2"
          >
            <div className={`${cardBgClass} rounded-3xl p-8`}>
              <h3 className="text-2xl font-semibold mb-8">Send a Message</h3>

              {formSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div
                    className={`p-4 rounded-full ${darkMode ? "bg-green-500/20" : "bg-green-100"
                      } mb-6`}
                  >
                    <CheckCircle2
                      size={32}
                      className={darkMode ? "text-green-400" : "text-green-600"}
                    />
                  </div>
                  <h4 className="text-xl font-medium mb-2">
                    Message Sent Successfully!
                  </h4>
                  <p className={subtextClass}>
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <label
                      className={`block mb-2 text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      className={`w-full ${inputClass} rounded-xl p-4 focus:outline-none focus:ring-2 ${darkMode
                        ? "focus:ring-pink-500/50"
                        : "focus:ring-purple-500/50"
                        } transition-all`}
                      placeholder="John Doe"
                    />
                    {formErrors.name && (
                      <p className="mt-2 text-sm text-red-500">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      className={`block mb-2 text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      className={`w-full ${inputClass} rounded-xl p-4 focus:outline-none focus:ring-2 ${darkMode
                        ? "focus:ring-pink-500/50"
                        : "focus:ring-purple-500/50"
                        } transition-all`}
                      placeholder="johndoe@example.com"
                    />
                    {formErrors.email && (
                      <p className="mt-2 text-sm text-red-500">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      className={`block mb-2 text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleContactChange}
                      className={`w-full ${inputClass} rounded-xl p-4 focus:outline-none focus:ring-2 ${darkMode
                        ? "focus:ring-pink-500/50"
                        : "focus:ring-purple-500/50"
                        } transition-all`}
                      placeholder="Project Inquiry"
                    />
                    {formErrors.subject && (
                      <p className="mt-2 text-sm text-red-500">
                        {formErrors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      className={`block mb-2 text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                    >
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={contactForm.message}
                      onChange={handleContactChange}
                      rows={5}
                      className={`w-full ${inputClass} rounded-xl p-4 focus:outline-none focus:ring-2 ${darkMode
                        ? "focus:ring-pink-500/50"
                        : "focus:ring-purple-500/50"
                        } transition-all`}
                      placeholder="Hello, I'd like to discuss a project..."
                    />
                    {formErrors.message && (
                      <p className="mt-2 text-sm text-red-500">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className={`w-full flex justify-center items-center space-x-2 ${darkMode
                      ? "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                      } text-white rounded-xl py-4 cursor-pointer transition-all`}
                  >
                    <span>Send Message</span>
                    <Send size={16} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <footer
        className={`relative z-10 py-12 px-4 md:px-12 border-t ${borderClass} transition-colors duration-300`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="mb-8 md:mb-0">
              <span className={`text-2xl font-bold ${gradientTextClass}`}>
                Deepakshi Sharma
              </span>
              <p className={`mt-4 text-sm ${subtextClass} max-w-md`}>
                Thank you for visiting my personal portfolio website. Connect
                with me over socials.
              </p>
            </div>
          </div>

          <div
            className={`pt-8 border-t ${borderClass} flex flex-col md:flex-row justify-between items-center`}
          >
            <div className={`text-sm ${subtextClass}`}>
              <span>© {new Date().getFullYear()} All Rights Reserved</span>
            </div>

            <div className={`text-sm ${subtextClass} mt-4 md:mt-0`}>
              <span>
                Designed and Developed 💛 by{" "}
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Deepakshi Sharma
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>

      <motion.button
        initial={{ opacity: 0 }}
        animate={controls}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed cursor-pointer bottom-6 right-6 ${darkMode
          ? "bg-gradient-to-r from-pink-600 to-purple-600 text-white"
          : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
          } w-12 h-12 rounded-full flex items-center justify-center z-50 shadow-lg`}
        aria-label="Scroll to top"
      >
        <ArrowUpRight size={20} />
      </motion.button>

      {
        toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 ${toast.type === "success"
              ? darkMode
                ? "bg-green-500/80"
                : "bg-green-500"
              : darkMode
                ? "bg-gradient-to-r from-purple-600 to-pink-600"
                : "bg-gradient-to-r from-indigo-600 to-purple-600"
              } text-white px-6 py-3 rounded-xl shadow-lg flex items-center space-x-4`}
          >
            <div>
              {toast.type === "success" ? (
                <CheckCircle2 size={20} />
              ) : (
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white/30"></span>
              )}
            </div>
            <div>{toast.message}</div>
            <X
              size={18}
              className="cursor-pointer"
              onClick={() => setToast({ visible: false, message: "", type: "" })}
            />
          </motion.div>
        )
      }
    </main >
  );
}

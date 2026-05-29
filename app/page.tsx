"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useState } from "react";

/* ---------------- TYPES ---------------- */

type Project = {
  title: string;
  desc: string;
  details: string;
  image: string;
  images?: string[];
  category: "UI/UX" | "Graphic" | "Branding";
};

type ProjectCardProps = Project & {
  onClick: () => void;
};

/* ---------------- SLUG ---------------- */

const createSlug = (title: string): string =>
  title
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/(^-|-$)+/g, "");

/* ---------------- ANIMATION ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
    },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/* ---------------- DATA ---------------- */

const uiuxProjects: Project[] = [
  {
    title: "Fintech App",
    desc: "Banking UX redesign focused on simplicity and trust",
    details:
      "A polished banking experience built around clarity, quick payments, secure account access, and easy transaction tracking for modern customers.",
    image: "/projects/fintech-app.png",
    images: [
      "/projects/fintech-app.png",
      "/projects/fintech-app-detail.png",
      "/projects/fintech-logo.app.png",
    ],
    category: "UI/UX",
  },
  {
    title: "E-commerce UX",
    desc: "Optimized shopping flow to improve conversions",
    details:
      "Designed a responsive shopping experience that removes friction from checkout while maintaining intuitive product discovery and mobile-first interactions.",
    image: "/projects/e-commerece 1.png.png",
    images: [
      "/projects/e-commerece 1.png.png",
      "/projects/e-commerece2.png.png",
      "/projects/e-commerece logo.png",
    ],
    category: "UI/UX",
  },
  {
    title: "Dashboard UI",
    desc: "Data visualization system with clean hierarchy",
    details:
      "Created an analytics dashboard that surfaces key metrics immediately with a balanced layout, strong typography, and simplified filtering.",
    image: "/projects/file_000000003984720cb47c792c5780b78f.png",
    images: [
      "/projects/file_000000003984720cb47c792c5780b78f.png",
    ],
    category: "UI/UX",
  },
];

const graphicProjects: Project[] = [
  {
    title: "Poster Design",
    desc: "High-impact marketing poster layouts",
    details:
      "Bold visuals and typographic hierarchy bring attention to event messaging while maintaining strong brand consistency.",
    image: "/projects/20260505_091339.png",
    images: [
      "/projects/20260505_091339.png",
      "/projects/HBD MAMA.png",
      "/projects/HNM MAY.png",
      "/projects/THANK YOU NOTE camp deborah 2026-2.jpg",
      "/projects/christmass card,png.jpg",
      "/projects/WE ARE HIRING.png.jpg",
    ],
    category: "Graphic",
  },
  {
    title: "Flyer Design",
    desc: "Event promotional visual communication",
    details:
      "A polished flyer series with clear callouts, clean spacing, and bright accents to drive strong audience response.",
    image: "/projects/Believers conference,.png",
    images: [
      "/projects/Believers conference,.png",
      "/projects/d day.jpg",
      "/projects/meet our host.jpg",
      "/projects/REV KESIENA PROFILE,..jpg",
      "/projects/EV. SHAALA UKAA profile,.,.jpg",
      "/projects/my resume.png.png",
    ],
    category: "Graphic",
  },
  {
    title: "Banner Design",
    desc: "Digital advertising banner creatives",
    details:
      "Designed scalable banner formats for online campaigns with compelling visual anchors and concise messaging.",
    image: "/projects/STP ROLLUP BANNER FOR PRINTING.png.jpg",
    images: [
      "/projects/STP ROLLUP BANNER FOR PRINTING.png.jpg",
      "/projects/STP 2026 FLYER  PRINTABLE FOR VENUE WALL.png.jpg",
    ],
    category: "Graphic",
  },
];

const brandingProjects: Project[] = [
  {
    title: "Brand Identity",
    desc: "Complete visual identity system design",
    details:
      "Developed a cohesive identity system with modern typography, color strategy, and iconography for consistent digital and print use.",
    image: "/projects/AFRIMODE.png.jpg",
    images: [
      "/projects/AFRIMODE.png.jpg",
      "/projects/engeneering brand.png.jpg",
      "/projects/Visual Identity Design.png.jpg",
    ],
    category: "Branding",
  },
  {
    title: "Logo Design",
    desc: "Minimal and modern logo exploration",
    details:
      "Explored fresh logo concepts with bold mark treatments and versatile layouts for brand recognition.",
    image: "/projects/EPIC DIMENSION LOGO recovered without back g.png",
    images: [
      "/projects/EPIC DIMENSION LOGO recovered without back g.png",
      "/projects/AFRIQUE.png",
      "/projects/asweto's kitchen logo.png",
      "/projects/AFRICANS COMMENT.png",
      "/projects/CONSULTANT SERVICE.PNG",
      "/projects/EPIC DIMENSION LOGO recovered 2, - Copy.png",
    ],
    category: "Branding",
  },
  {
    title: "Brand Guidelines",
    desc: "Typography, color and system rules",
    details:
      "Packaged visual rules, usage guidelines, and asset structure to keep future production on brand.",
    image: "/projects/brand guidline 1.png.jpg",
    images: [
      "/projects/brand guidline 1.png.jpg",
      "/projects/brand guidline 2.png.png",
      "/projects/brand guidline 3.png.jpg",
    ],
    category: "Branding",
  },
];

const allProjects: Project[] = [...uiuxProjects, ...graphicProjects, ...brandingProjects];

/* ---------------- CARD ---------------- */

function ProjectCard({ title, desc, image, onClick }: ProjectCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.03 }}
      role="button"
      tabIndex={0}
      aria-label={`Open project ${title}`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
      className="
        cursor-pointer select-none
        group
        bg-white/5 border border-white/10
        rounded-[28px] p-5 md:p-7
        hover:bg-white/10
        hover:-translate-y-1
        hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]
        transition-all duration-500 ease-out
      "
    >
      <Image
        src={image}
        alt={title}
        width={800}
        height={600}
        className="h-72 md:h-80 w-full object-cover rounded-[24px] mb-6 group-hover:scale-[1.05] transition-all duration-500"
        sizes="(max-width: 768px) 100vw, 45vw"
      />

      <h3 className="text-2xl md:text-3xl font-semibold">{title}</h3>
      <p className="text-gray-300 mt-3 text-base md:text-lg leading-relaxed">{desc}</p>
    </motion.div>
  );
}

/* ---------------- MAIN PAGE ---------------- */

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const renderSection = (id: string, title: string, data: Project[]) => (
    <motion.section
      id={id}
      className="py-20 md:py-28 px-4 md:px-6 max-w-6xl mx-auto"
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.h2
        variants={fadeUp}
        className="text-3xl md:text-5xl font-semibold mb-10 tracking-tight"
      >
        {title}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
        {data.map((p) => (
          <ProjectCard
            key={p.title}
            {...p}
            onClick={() => openProject(p)}
          />
        ))}
      </div>
    </motion.section>
  );

  return (
    <main className="relative min-h-screen text-white overflow-x-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#020617] via-[#050b1a] to-[#070f2e]">
        <div className="absolute top-[-200px] left-[-200px] w-[650px] h-[650px] bg-blue-600/30 blur-[180px] rounded-full" />
        <div className="absolute bottom-[-250px] right-[-200px] w-[700px] h-[700px] bg-indigo-500/25 blur-[220px] rounded-full" />
        <div className="absolute top-[35%] left-[40%] w-[550px] h-[550px] bg-cyan-400/15 blur-[240px] rounded-full" />
      </div>

      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-4 md:px-8 py-4 md:py-5 bg-black/20 backdrop-blur-2xl border-b border-white/10 z-50">
        <h1 className="text-lg md:text-xl font-semibold">
          Jeremiah Kesen
        </h1>
      </nav>

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="min-h-[80vh] flex flex-col justify-center items-center text-center px-4 md:px-6 py-10"
      >
        <p className="text-gray-300 tracking-[0.45em] uppercase text-xs mb-6">
          UI/UX & Graphic Designer Portfolio
        </p>

        <h1 className="text-4xl md:text-7xl font-semibold bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent">
          Jeremiah Kesen
        </h1>

        <p className="text-gray-300 mt-6 max-w-md md:max-w-2xl leading-relaxed whitespace-pre-line">
          In UI/UX design, I focus on usability, accessibility, and seamless user flows—ensuring that every interaction feels natural and efficient guiding users effortlessly from entry point to task completion.

          In graphic design, I create bold, clear, and impactful visuals that communicate ideas effectively. Whether it’s branding, marketing materials, or digital assets.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap justify-center">
          <a
            href="#uiux"
            className="px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-500 transition font-medium"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-7 py-3 rounded-full border border-white/20 hover:bg-white/10 transition font-medium"
          >
            Contact Me
          </a>
        </div>
      </motion.section>

      {/* PROJECTS */}
      {renderSection("uiux", "UI/UX Projects", uiuxProjects)}
      {renderSection("graphic", "Graphic Design Projects", graphicProjects)}
      {renderSection("branding", "Branding Projects", brandingProjects)}

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="py-20 md:py-28 px-4 md:px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">
          Let’s Work Together
        </h2>

        <a
          href="https://wa.me/254740144496"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-green-400 transition block text-base md:text-lg"
        >
          WhatsApp: +254 740 144 496
        </a>

        <a
          href="tel:+254797863334"
          className="text-gray-300 hover:text-blue-400 transition block mt-3 text-base md:text-lg"
        >
          Call: +254 797 863 334
        </a>

        <a
          href="mailto:jeremiahkesen3@gmail.com"
          className="text-gray-300 hover:text-purple-400 transition block mt-3 text-base md:text-lg"
        >
          Email: jeremiahkesen3@gmail.com
        </a>
      </motion.section>

      {selectedProject && (
        <div onClick={closeProject} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-4 sm:px-6 sm:py-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[min(calc(100vw-1rem),720px)] rounded-[28px] bg-slate-950/95 border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="max-h-[calc(100vh-2rem)] overflow-y-auto">
              <div className="flex flex-col gap-4 p-4 sm:p-5 border-b border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Project Detail</p>
                  <h2 className="text-2xl md:text-4xl font-semibold mt-2">{selectedProject.title}</h2>
                </div>
                <button
                  onClick={closeProject}
                  className="self-start rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/90 hover:bg-white/10 transition"
                  aria-label="Close project details"
                >
                  Close
                </button>
              </div>

              <div className="mt-4 px-4 pb-6 sm:px-5 sm:pb-5 bg-slate-950">
                <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
                  <div className="rounded-[24px] bg-slate-900 overflow-hidden shadow-2xl max-h-[280px] md:max-h-[300px]">
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      width={1000}
                      height={1000}
                      className="w-full h-[240px] sm:h-[260px] md:h-[280px] object-contain bg-slate-900"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  {selectedProject.images?.slice(1).map((img) => (
                    <div
                      key={img}
                      className="rounded-[24px] bg-slate-900 overflow-hidden shadow-2xl max-h-[220px] md:max-h-[240px]"
                    >
                      <Image
                        src={img}
                        alt={`${selectedProject.title} visual`}
                        width={1000}
                        height={1000}
                        className="w-full h-[190px] sm:h-[210px] md:h-[220px] object-contain bg-slate-900"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-gray-400 text-sm">
        © 2026 Jeremiah Kesen. All rights reserved.
      </footer>
    </main>
  );
}
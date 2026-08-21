"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AIMathBackground } from "@/components/ui/ai-math-background";
import { NeuralCanvas } from "@/components/ui/neural-canvas";

const titles = [
  "AI Developer",
  "Open Source Contributor",
  "Competitive Programmer",
  "LangChain Integrator",
];

function useTypewriter(words: string[], typingSpeed = 80, deletingSpeed = 45, pauseTime = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.slice(0, text.length + 1));
          if (text.length + 1 === currentWord.length) {
            setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          setText(currentWord.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(titles);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-16">
      {/* Deep Obsidian Black Base */}
      <div className="absolute inset-0 bg-[#030712]" />

      {/* Interactive Neural Network Particles & Synapses */}
      <NeuralCanvas />

      {/* AI / Machine Learning Math & Blueprint Diagrams */}
      <AIMathBackground />

      {/* Tech Grid Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />

      {/* Central Blue Ambient Spotlight (Matches Kishan Reference Aesthetic) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 h-[450px] w-[650px] rounded-full bg-blue-600/12 blur-[140px]" />
        <div className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 h-[300px] w-[450px] rounded-full bg-sky-400/8 blur-[100px]" />
      </div>

      {/* Edge Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at 50% 45%, transparent 15%, #030712 95%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-blue-500/20 bg-blue-950/40 px-4 py-1.5 text-sm backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.1)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-gray-200 text-xs sm:text-sm font-medium tracking-wide">
            B.Tech CSE &apos;28 · IIIT Lucknow
          </span>
        </motion.div>

        {/* Main Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 text-5xl font-extrabold tracking-tight sm:text-7xl drop-shadow-sm"
        >
          <span className="text-white">Nishchal </span>
          <span className="gradient-text">Chandel</span>
        </motion.h1>

        {/* Typewriter Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-3 h-8 flex items-center justify-center"
        >
          <span className="font-mono text-sm sm:text-base text-sky-400 font-medium tracking-wide">
            {typed}
          </span>
          <span className="ml-1 inline-block w-[2px] h-5 bg-sky-400 animate-pulse" />
        </motion.div>

        {/* Social Handle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mb-7 font-mono text-xs text-gray-400 tracking-wider"
        >
          @ayanokojix21
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mb-10 max-w-2xl text-base text-gray-300 sm:text-lg leading-relaxed font-normal"
        >
          CS undergrad at IIIT Lucknow. Mostly building AI applications, doing
          competitive programming, and trying out new open-source tools.
        </motion.p>

        {/* Call to Actions (Styled Like Reference with Glowing Accents) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(56,189,248,0.6)] active:scale-95"
          >
            View Projects
          </a>
          <a
            href="https://drive.google.com/file/d/1AYjLA3ob8wjfImchkQPG-OlkGIHCgvRz/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/[0.1] hover:border-white/20 active:scale-95"
          >
            <Download className="mr-2 h-4 w-4 text-sky-400" />
            Resume
          </a>
          <div className="flex items-center gap-1.5 ml-1">
            <a
              href="https://github.com/ayanokojix21"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full p-2.5 text-gray-400 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/nishchal-chandel-b043b9319/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-full p-2.5 text-gray-400 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20"
        >
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-xs text-gray-400 transition-colors hover:text-sky-300 font-mono"
          >
            <span>scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown className="h-4 w-4 text-sky-400" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

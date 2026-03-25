"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { portfolio } from "@/lib/data";

export function Hero() {
  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-center px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-sky-100/80 blur-3xl sm:-right-16 sm:h-96 sm:w-96" />
        <div className="absolute -left-20 bottom-1/4 h-64 w-64 rounded-full bg-violet-100/70 blur-3xl sm:-left-12" />
      </div>

      <motion.div
        className="mx-auto w-full max-w-3xl"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
          Portfolio
        </p>
        <h1
          id="hero-heading"
          className="mt-4 text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.1]"
        >
          {portfolio.name}
        </h1>
        <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 sm:text-xl">
          {portfolio.tagline}
        </p>
        <p className="mt-3 inline-flex items-center rounded-full border border-slate-200/80 bg-white/60 px-3 py-1 text-sm text-slate-700 shadow-sm backdrop-blur-sm">
          {portfolio.role}
        </p>
      </motion.div>

      <motion.a
        href="#about"
        className="mx-auto mt-auto flex flex-col items-center gap-1 pt-16 text-sm text-slate-500 transition-colors hover:text-slate-800"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        aria-label="소개 섹션으로 스크롤"
      >
        <span className="sr-only">아래로 스크롤</span>
        <ChevronDown className="h-6 w-6 animate-bounce" aria-hidden />
      </motion.a>
    </section>
  );
}

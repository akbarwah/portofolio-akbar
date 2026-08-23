"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Send, Download, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 overflow-hidden transition-colors duration-300">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-teal-400/20 dark:bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="md:col-span-7 text-center md:text-left"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              Akbar Wahyu Adi
            </h1>

            <div className="flex flex-col items-center md:items-start mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-slate-700 dark:text-slate-200 mb-3">
                Psychologist <span className="text-slate-300 dark:text-slate-600 font-light mx-1">|</span> HR Professional
              </h2>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                <div
                  className="flex items-center gap-1.5 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-sm font-semibold shadow-sm"
                >
                  <ShieldCheck size={14} />
                  <span>STR 20252483-2026-0558</span>
                </div>
                <div
                  className="flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-400 text-sm font-semibold shadow-sm"
                >
                  <ShieldCheck size={14} />
                  <span>SILP-09B99E137501</span>
                </div>
              </div>
            </div>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Applying psychological insights to build better HR systems, healthier workplace cultures, and stronger teams.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#contact"
                className="px-8 py-4 bg-teal-600 dark:bg-teal-500 text-white rounded-2xl font-bold hover:bg-teal-700 dark:hover:bg-teal-400 transition-all shadow-[0_8px_30px_rgb(13,148,136,0.3)] hover:shadow-[0_8px_30px_rgb(13,148,136,0.5)] flex items-center justify-center gap-2 transform hover:-translate-y-1"
              >
                <Send size={18} /> Let&apos;s Collaborate
              </a>
              <a
                href="https://drive.google.com/file/d/1H1c-ua8KTgDNlUHwdhp8pIz8rOMdAncW/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white dark:bg-slate-900/50 backdrop-blur-sm text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-2xl font-bold hover:border-teal-500 hover:text-teal-600 dark:hover:text-teal-400 transition-all flex items-center justify-center gap-2 hover:shadow-lg transform hover:-translate-y-1"
              >
                <Download size={20} /> Download CV
              </a>
            </div>
          </motion.div>

          {/* Right Photo with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="md:col-span-5 relative flex justify-center"
          >
            {/* Main Photo Container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 z-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-500 rounded-[2rem] rotate-6 opacity-20 dark:opacity-40 blur-xl"></div>
              <div className="absolute inset-0 rounded-[2rem] border-2 border-white/50 dark:border-slate-700/50 overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-2xl">
                <Image
                  src="/images/logos/Akbar-Wahyu-Photo.png"
                  alt="Akbar Wahyu Adi"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "80% 60%", transform: "scale(1.4)" }}
                  priority
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
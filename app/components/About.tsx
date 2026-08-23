"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { skillsData } from "@/app/lib/data";
import { fadeInUp, staggerContainer, scaleIn } from "@/app/lib/animations";
import SpotlightCard from "./SpotlightCard";

export default function About() {
  return (
    <>
      <section id="about" className="py-24 bg-white dark:bg-slate-950 relative scroll-mt-20 transition-colors duration-300">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-400/10 dark:bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="text-center"
          >
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 font-bold text-xs uppercase tracking-wider border border-teal-200/60 dark:border-teal-800/60 shadow-sm">
                About
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                About Me
              </h2>
            </div>
            <div className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed space-y-6">
              <p>
                I bridge the gap between human behavior and sustainable success. As a Licensed Psychologist with{" "}
                <strong className="dark:text-white relative inline-block">
                  <span className="relative z-10">4 years of hands-on HR experience</span>
                  <span className="absolute bottom-1 left-0 w-full h-2 bg-teal-200 dark:bg-teal-900/60 -z-10 rounded-sm"></span>
                </strong>, I bring an analytical
                and empathetic approach to people development. My work centers on evidence-based{" "}
                psychological assessments, strategic employee engagement, and clinical counseling, ensuring
                organizations build resilient teams while empowering individuals to thrive.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 dark:bg-slate-900 text-white transition-colors duration-300 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-teal-500/10 text-teal-400 font-bold text-xs uppercase tracking-wider border border-teal-500/20 shadow-sm">
                <Star size={12} fill="currentColor" /> Competencies
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Core Competencies
              </h2>
            </div>
            
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-4"
            >
              {skillsData.map((skill, index) => (
                <SpotlightCard
                  key={index}
                  spotlightColor="rgba(20, 184, 166, 0.2)"
                  className="rounded-full"
                >
                  <motion.span
                    variants={scaleIn}
                    className="block px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-slate-200 font-medium hover:bg-white/10 hover:border-teal-500/50 hover:text-white transition-all cursor-default text-sm md:text-base shadow-lg shadow-black/20"
                  >
                    {skill}
                  </motion.span>
                </SpotlightCard>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
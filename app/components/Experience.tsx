"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, CheckCircle2 } from "lucide-react";
import { experienceData } from "@/app/lib/data";
import { fadeInUp } from "@/app/lib/animations";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-[#0B1120] scroll-mt-20 transition-colors duration-300 relative border-t border-slate-100 dark:border-slate-800/80">
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 font-bold text-xs uppercase tracking-wider border border-teal-200/60 dark:border-teal-800/60 shadow-sm">
            Career Path
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Professional Journey
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            A track record in HR, talent acquisition, people development, and psychologist.
          </p>
        </motion.div>

        <div className="space-y-8 relative">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <SpotlightCard className="bg-white dark:bg-[#0F172A]/80 backdrop-blur-lg p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-teal-200 dark:hover:border-teal-500/50 transition-colors flex flex-col md:flex-row gap-6 group hover:shadow-xl dark:hover:shadow-teal-900/10">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center overflow-hidden relative group-hover:scale-110 transition-transform duration-500">
                    <Image src={exp.logo} alt={exp.company} fill className="object-contain p-2 relative z-10" sizes="64px" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 font-bold">{exp.company}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <span className="inline-block px-3 py-1 bg-teal-50 dark:bg-slate-800/80 border border-teal-100 dark:border-slate-700 rounded-xl text-xs font-bold text-teal-700 dark:text-teal-400 mb-1 backdrop-blur-sm">
                        {exp.period}
                      </span>
                      <p className="text-slate-500 dark:text-slate-400 text-xs flex md:justify-end items-center gap-1 mt-1">
                        <MapPin size={12} className="text-teal-500/70" /> {exp.location}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {exp.desc.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-400 text-sm">
                        <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center">
                          <CheckCircle2 className="text-teal-600 dark:text-teal-400" size={10} />
                        </div>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
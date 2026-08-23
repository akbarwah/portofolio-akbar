"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, ExternalLink } from "lucide-react";
import { educationData, trainingsData } from "@/app/lib/data";
import { fadeInUp } from "@/app/lib/animations";
import SpotlightCard from "./SpotlightCard";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white dark:bg-[#0B1121] border-t border-slate-200 dark:border-slate-800 scroll-mt-20 transition-colors duration-300 relative overflow-hidden">
      <div className="absolute -top-32 right-0 w-96 h-96 bg-teal-400/10 dark:bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 font-bold text-xs uppercase tracking-wider border border-teal-200/60 dark:border-teal-800/60 shadow-sm">
            Qualifications
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Education & Certifications
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Academic credentials and ongoing professional development in psychology and human resources.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-5">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h3 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
                <div className="p-2 bg-teal-50 dark:bg-teal-900/30 rounded-xl">
                  <GraduationCap className="text-teal-600 dark:text-teal-400" size={22} />
                </div>
                Academic Background
              </h3>
              <div className="space-y-6">
                {educationData.map((edu, index) => (
                  <SpotlightCard
                    key={index}
                    className="bg-slate-50 dark:bg-[#0F172A]/80 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1"
                  >
                    <div className="w-12 h-1 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full mb-4"></div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{edu.school}</h3>
                    <p className="text-teal-700 dark:text-teal-400 font-semibold mt-1">{edu.degree}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">{edu.year}</p>
                    {edu.note && (
                      <div className="mt-4 p-3 bg-teal-50/50 dark:bg-slate-800/50 rounded-xl border border-teal-100/50 dark:border-slate-700">
                        <p className="text-slate-600 dark:text-slate-400 text-sm font-medium italic">&quot;{edu.note}&quot;</p>
                      </div>
                    )}
                  </SpotlightCard>
                ))}
              </div>
            </motion.div>
          </div>
          
          <div className="md:col-span-7">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <h3 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3 text-slate-900 dark:text-white">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                  <Award className="text-blue-600 dark:text-blue-400" size={22} />
                </div>
                Certifications & Courses
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {trainingsData.map((train, index) => (
                  <a
                    key={index}
                    href={train.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    <SpotlightCard
                      className="p-5 md:p-6 rounded-3xl bg-slate-50 dark:bg-[#0F172A]/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm transition-all h-full flex flex-col justify-between group hover:-translate-y-1 hover:shadow-lg"
                      spotlightColor="rgba(59, 130, 246, 0.15)"
                    >
                      <div className="flex justify-between items-start gap-3 mb-4">
                        <h4 className="text-slate-900 dark:text-white font-bold text-sm md:text-base leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {train.name}
                        </h4>
                        <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 group-hover:text-white text-slate-400 transition-colors shadow-sm">
                          <ExternalLink size={14} />
                        </div>
                      </div>
                      <div className="pt-4 mt-auto border-t border-slate-200 dark:border-slate-700/50 flex justify-between items-center text-xs md:text-sm font-semibold">
                        <span className="text-slate-600 dark:text-slate-400 truncate max-w-[70%]">{train.issuer}</span>
                        <span className="text-teal-600 dark:text-teal-500 bg-teal-50 dark:bg-teal-900/30 px-2.5 py-1 rounded-lg">{train.year}</span>
                      </div>
                    </SpotlightCard>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
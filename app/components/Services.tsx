"use client";

import { motion } from "framer-motion";
import {
  Users,
  Brain,
  ClipboardList,
  Briefcase,
  GraduationCap,
  LineChart,
  type LucideIcon,
} from "lucide-react";
import { servicesData } from "@/app/lib/data";
import { fadeInUp } from "@/app/lib/animations";
import SpotlightCard from "./SpotlightCard";

const iconMap: Record<string, LucideIcon> = {
  Users,
  Brain,
  ClipboardList,
  Briefcase,
  GraduationCap,
  LineChart,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-950 scroll-mt-20 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 font-bold text-xs uppercase tracking-wider border border-teal-200/60 dark:border-teal-800/60 shadow-sm">
            Services
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Services & Expertise
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Delivering strategic HR solutions for organizations and professional psychological services for individuals.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[minmax(280px,auto)]">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.iconName || "Briefcase"];
            
            // Bento logic: some cards span 2 columns or rows
            let bentoClasses = "col-span-1 lg:col-span-1";
            if (index === 0) bentoClasses = "col-span-1 md:col-span-2 lg:col-span-2 row-span-1 md:row-span-2"; // Large highlight
            else if (index === 1) bentoClasses = "col-span-1 md:col-span-1 lg:col-span-2"; // Wide
            else if (index === 4 || index === 5) bentoClasses = "col-span-1 md:col-span-2 lg:col-span-2"; // Wide

            return (
              <SpotlightCard
                key={index}
                className={`group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]/80 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-none transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-teal-500/10 dark:hover:shadow-teal-500/10 hover:border-teal-200/80 dark:hover:border-teal-800/50 relative overflow-hidden ${bentoClasses}`}
              >
                {/* Decorative background watermark icon to fill negative space */}
                <div className="absolute -bottom-8 -right-8 text-slate-300 dark:text-slate-700 opacity-[0.15] dark:opacity-10 transform group-hover:-translate-y-4 group-hover:-translate-x-4 transition-transform duration-700 pointer-events-none z-0">
                  <Icon size={index === 0 ? 280 : (bentoClasses.includes('col-span-2') ? 180 : 150)} />
                </div>

                <div className="p-8 h-full flex flex-col relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-slate-800/50 flex items-center justify-center mb-6 border border-teal-100 dark:border-slate-700 relative overflow-hidden group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-teal-100 dark:group-hover:bg-teal-900/40 group-hover:border-teal-300 dark:group-hover:border-teal-600/50 transition-all duration-300">
                    <div className="absolute inset-0 bg-teal-400/20 dark:bg-teal-500/10 blur-xl rounded-full group-hover:bg-teal-400/30 dark:group-hover:bg-teal-500/20 transition-colors duration-300"></div>
                    <Icon className="text-teal-600 dark:text-teal-400 relative z-10 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors duration-300" size={26} />
                  </div>
                  
                  <h3 className={`font-bold text-slate-900 dark:text-white mb-3 ${index === 0 ? "text-2xl md:text-3xl" : "text-xl"}`}>
                    {service.title}
                  </h3>
                  
                  <p className={`text-slate-600 dark:text-slate-400 leading-relaxed mt-auto ${index === 0 ? "text-base md:text-lg" : "text-sm"}`}>
                    {service.desc}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
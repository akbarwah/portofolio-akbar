"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Rocket,
  CheckCircle2,
  Sparkles,
  X,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { projectsData } from "@/app/lib/data";
import { fadeInUp } from "@/app/lib/animations";

export default function FeaturedProject() {
  const [selectedProject, setSelectedProject] = useState<typeof projectsData[0] | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950 scroll-mt-20 relative overflow-hidden transition-colors duration-300 border-t border-slate-200/80 dark:border-slate-800/80">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-400/5 dark:bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 -left-40 w-96 h-96 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 font-bold text-xs uppercase tracking-wider border border-teal-200/60 dark:border-teal-800/60 shadow-sm">
            <Sparkles size={12} className="text-teal-500" />
            Side Projects & Systems
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Programs & Built Systems
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            In my spare time, I build web apps and custom tools for workplace needs, ranging from company HRIS and assessment tools to small business platforms.
          </p>
        </motion.div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projectsData.map((project, index) => {
            const isFeatured = index === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col h-full shadow-sm hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-700 hover:-translate-y-1 transition-all duration-300 ${
                  isFeatured ? "lg:col-span-2" : "col-span-1"
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden relative border border-slate-200 dark:border-slate-700 bg-white group-hover:scale-105 transition-transform duration-300 shadow-sm">
                    {project.logo && project.logo !== "" ? (
                      <Image src={project.logo} alt={project.title} fill className="object-cover" unoptimized />
                    ) : (
                      <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">Log</div>
                    )}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 shadow-sm">
                    {project.year}
                  </span>
                </div>
                
                <h3 className={`font-bold text-slate-900 dark:text-white mb-1 group-hover:text-teal-600 dark:hover:text-teal-400 transition-colors ${isFeatured ? "text-2xl md:text-3xl" : "text-xl"}`}>
                  {project.title}
                </h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4">
                  {project.subtitle} <span className="font-light mx-1">|</span> {project.role}
                </p>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-grow line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5 overflow-hidden h-[26px]">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-[10px] font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-[10px] font-bold text-slate-500">+{project.techStack.length - 3}</span>
                    )}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-colors flex-shrink-0">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MODAL / POPUP */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-[#0F172A] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 dark:border-slate-700"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden relative border border-slate-200 dark:border-slate-700 bg-white">
                    {selectedProject.logo && selectedProject.logo !== "" && (
                      <Image src={selectedProject.logo} alt={selectedProject.title} fill className="object-cover" unoptimized />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedProject.title}</h3>
                    <p className="text-sm font-medium text-teal-600 dark:text-teal-400">{selectedProject.subtitle}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-colors focus:outline-none"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body (Scrollable) */}
              <div className="overflow-y-auto p-6 md:p-8 custom-scrollbar">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left Column (Main Info) */}
                  <div className="lg:col-span-2 space-y-8">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Overview</h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Highlights (if any) */}
                    {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {selectedProject.highlights.map((h, i) => (
                          <div key={i} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50 rounded-xl p-4 text-center">
                            <p className="text-2xl font-extrabold text-teal-600 dark:text-teal-400 mb-1">{h.value}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{h.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Features / Details */}
                    {selectedProject.features && selectedProject.features.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-teal-500" />
                          Key Deliverables & Features
                        </h4>
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                          {selectedProject.features.map((f, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-1.5 flex-shrink-0" />
                              <span className="leading-relaxed">{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right Column (Sidebar) */}
                  <div className="space-y-8 lg:border-l lg:border-slate-100 lg:dark:border-slate-800 lg:pl-8">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Role</h4>
                      <p className="text-slate-900 dark:text-white font-semibold">{selectedProject.role}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Year / Status</h4>
                      <p className="text-slate-900 dark:text-white font-semibold">{selectedProject.year} • {selectedProject.status}</p>
                    </div>

                    {selectedProject.liveUrl && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Live Website</h4>
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm rounded-xl transition-colors shadow-sm"
                        >
                          Visit Website
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    )}

                    {selectedProject.techStack && selectedProject.techStack.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Tech Stack / Tools</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Screenshots Gallery */}
                {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
                  <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-6 flex items-center gap-2">
                      <Rocket size={14} className="text-teal-500" />
                      Visual Documentation
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {selectedProject.screenshots.map((shot, idx) => (
                        <div key={idx} className="group relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 aspect-video bg-slate-100 dark:bg-slate-900">
                          <Image 
                            src={shot.url} 
                            alt={shot.caption} 
                            fill 
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            unoptimized 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                            <p className="text-white text-sm font-medium">{shot.caption}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Inline styles for modal scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #334155;
        }
      `}} />
    </section>
  );
}
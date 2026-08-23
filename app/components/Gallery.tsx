"use client";

import { motion } from "framer-motion";
import { Camera, ArrowRight } from "lucide-react";
import Image from "next/image";
import { fadeInUp } from "@/app/lib/animations";

const galleryData = [
  {
    id: 1,
    src: "/images/gallery/photo-1.jpg",
    title: "Corporate Training",
    desc: "Facilitating leadership development and HR strategies for managerial levels.",
  },
  {
    id: 2,
    src: "/images/gallery/photo-2.jpg",
    title: "Public Seminar",
    desc: "Delivering impactful psychological insights and motivation to high school students.",
  },
  {
    id: 3,
    src: "/images/gallery/photo-3.jpg",
    title: "Interactive Workshop",
    desc: "Engaging elementary students with tailored psychological activities.",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white dark:bg-slate-900 scroll-mt-20 transition-colors duration-300 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold text-sm border border-blue-100 dark:border-blue-800/50">
              <Camera size={14} /> Beyond The Desk
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 dark:text-white">On The Ground</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Speaking, training, and directly helping teams navigate psychological challenges at work.
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-400 dark:text-slate-500 mb-2">
            Swipe or scroll to explore <ArrowRight size={16} className="animate-pulse text-blue-500" />
          </div>
        </motion.div>

        {/* Gallery Carousel (Horizontal Scroll) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {galleryData.map((item) => (
            <div 
              key={item.id}
              className="relative flex-none w-[85vw] sm:w-[400px] md:w-[500px] aspect-[4/3] rounded-3xl overflow-hidden snap-center group shadow-lg shadow-slate-200/50 dark:shadow-none bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              {/* Fallback Placeholder (shown if image is commented out or missing) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <Camera className="text-slate-400 dark:text-slate-500 mb-3" size={36} />
                <span className="text-slate-500 dark:text-slate-400 font-medium text-sm text-center">
                  Taruh foto Anda di:<br/> 
                  <code className="text-xs bg-white dark:bg-slate-900 p-1.5 rounded-md mt-2 inline-block border border-slate-200 dark:border-slate-700 text-teal-600 dark:text-teal-400">
                    {item.src}
                  </code>
                </span>
              </div>

              {/* 
                TODO UNTUK USER: 
                Setelah foto Anda siap di folder public/images/gallery/, 
                hapus tanda komentar pada tag <Image> di bawah ini.
              */}
              {/* 
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 z-10"
                sizes="(max-width: 640px) 85vw, 500px"
                unoptimized
              />
              */}

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 z-20 pointer-events-none"></div>

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-30 pointer-events-none">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-200 text-sm md:text-base opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
          
          {/* Empty space at the end so the last item can be scrolled to the center slightly */}
          <div className="flex-none w-4 sm:w-12"></div>
        </motion.div>
        
        {/* Mobile Swipe Hint */}
        <div className="flex md:hidden items-center justify-center gap-2 mt-2 text-sm font-semibold text-slate-400 dark:text-slate-500">
          Swipe to explore <ArrowRight size={14} className="animate-pulse text-blue-500" />
        </div>

      </div>
      
      {/* Inline styles to hide scrollbar across different browsers */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}

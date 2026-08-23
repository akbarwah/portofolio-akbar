"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hexagon, Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { navLinks } from "@/app/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300">
      <div 
        className={`w-full max-w-5xl rounded-full transition-all duration-500 flex justify-between items-center px-6 ${
          scrolled 
            ? "py-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-teal-500/5 dark:shadow-slate-900/50 border border-slate-200/50 dark:border-slate-800/50" 
            : "py-4 bg-transparent border-transparent"
        }`}
      >
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="bg-teal-500 dark:bg-teal-600 p-1.5 rounded-full text-white shadow-sm shadow-teal-500/20 group-hover:scale-110 transition-transform">
            <Hexagon size={20} strokeWidth={2.5} fill="currentColor" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Akbar<span className="text-teal-500">.</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors relative group">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-500 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {mounted && (
            <button 
              aria-label="Toggle Dark Mode" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
              className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-slate-700 hover:text-teal-600 dark:hover:text-teal-400 transition-all hover:scale-110"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
          <button 
            aria-label="Toggle Menu" 
            className="md:hidden p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -20 }} 
            className="absolute top-20 left-4 right-4 md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="block text-center text-lg font-bold text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 px-4 py-3 rounded-2xl transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
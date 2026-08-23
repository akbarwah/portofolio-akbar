"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Linkedin, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { fadeInUp } from "@/app/lib/animations";
import SpotlightCard from "./SpotlightCard";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const response = await fetch("https://formspree.io/f/xojjajdr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setIsSubmitting(false);
        setErrorMsg("Ada masalah saat mengirim pesan. Silakan coba lagi.");
      }
    } catch {
      setIsSubmitting(false);
      setErrorMsg("Terjadi kesalahan koneksi. Periksa koneksi internet Anda.");
    }
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: "akbarwah.work@gmail.com", href: "mailto:akbarwah.work@gmail.com" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/akbarwap", href: "https://www.linkedin.com/in/akbarwap" },
    { icon: Phone, label: "WhatsApp", value: "+62 857-2466-3707", href: "https://wa.me/6285724663707" },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden text-white scroll-mt-20 border-t border-slate-800">
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-teal-400 font-bold text-xs uppercase tracking-wider backdrop-blur-md shadow-sm">
                Get In Touch
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-white leading-tight">
                Let&apos;s Empower <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">
                  People & Organizations.
                </span>
              </h2>
              <div className="text-slate-400 text-lg leading-relaxed space-y-4 max-w-lg">
                <p>
                  Whether you&apos;re an organization seeking a <strong>Strategic HR Partner</strong> to optimize your workforce, or an individual looking for professional <strong>Psychological Counseling</strong>.
                </p>
                <div className="flex flex-wrap gap-2 pt-4">
                  {["Fulltime", "Freelance", "Project-based"].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 text-sm font-semibold backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="block group">
                    <SpotlightCard spotlightColor="rgba(255,255,255,0.05)" className="flex items-center gap-6 p-4 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors backdrop-blur-md">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-teal-500/20 group-hover:text-teal-400 transition-all">
                        <Icon size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-slate-400 transition-colors">
                          {item.label}
                        </p>
                        <p className="text-white font-medium text-lg">{item.value}</p>
                      </div>
                    </SpotlightCard>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <SpotlightCard spotlightColor="rgba(20, 184, 166, 0.05)" className="bg-slate-800/40 backdrop-blur-2xl p-8 md:p-10 rounded-[2.5rem] text-white shadow-2xl border border-slate-700/50 min-h-[500px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center flex flex-col items-center justify-center py-8"
                  >
                    <div className="w-24 h-24 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(20,184,166,0.3)]">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4 text-white">Message Sent!</h3>
                    <p className="text-slate-400 mb-8 leading-relaxed max-w-sm mx-auto">
                      Thank you for reaching out. I have received your message and will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-8 py-4 bg-white/10 text-white rounded-2xl font-bold hover:bg-white/20 transition-colors border border-white/10"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h3 className="text-2xl md:text-3xl font-bold mb-8 text-white">Send Me a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-400 mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 text-white rounded-2xl focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 outline-none transition-all placeholder:text-slate-600"
                          placeholder="Budi Santoso"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-400 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 text-white rounded-2xl focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 outline-none transition-all placeholder:text-slate-600"
                          placeholder="budi@santoso.com"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-400 mb-2">
                          Message
                        </label>
                        <textarea
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-5 py-4 bg-slate-900/50 border border-slate-700 text-white rounded-2xl focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 outline-none resize-none transition-all placeholder:text-slate-600"
                          placeholder="How can I help you?"
                          required
                        />
                      </div>

                      {errorMsg && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                        >
                          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                          <span>{errorMsg}</span>
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 mt-4 rounded-2xl font-bold text-white transition-all bg-teal-500 hover:bg-teal-400 shadow-[0_0_30px_rgba(20,184,166,0.3)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 transform hover:-translate-y-1 active:scale-95"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin" size={20} />
                            Sending...
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
          © 2026 Akbarwap. All rights reserved.
        </div>
      </div>
    </section>
  );
}
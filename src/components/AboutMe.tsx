"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Rocket, Palette, Globe, Zap } from "lucide-react";

const AboutMe = () => {
  const stats = [
    { label: "Experience", value: "Student", icon: Zap },
    { label: "Projects", value: "10+", icon: Rocket },
    { label: "Learning", value: "React", icon: Globe },
    { label: "Focus", value: "UI/UX", icon: Palette },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 dark:text-white mb-4">
              ABOUT <span className="text-zinc-400">ME</span>
            </h2>
            <div className="h-1.5 w-24 bg-zinc-900 dark:bg-white rounded-full" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl text-zinc-500 dark:text-zinc-400 text-lg font-medium leading-relaxed"
          >
            {portfolioData.bio}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="relative group p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-500">
               <div className="absolute -top-6 -left-6 w-12 h-12 bg-zinc-900 dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-black shadow-xl">
                 <Rocket className="w-6 h-6" />
               </div>
               <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-4 tracking-tight">My Journey</h3>
               <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                 {portfolioData.journey}
               </p>
            </div>

            <div className="relative group p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-500">
               <div className="absolute -top-6 -left-6 w-12 h-12 bg-zinc-900 dark:bg-white rounded-2xl flex items-center justify-center text-white dark:text-black shadow-xl">
                 <Palette className="w-6 h-6" />
               </div>
               <h3 className="text-2xl font-black text-zinc-900 dark:text-white mb-4 tracking-tight">Passion for Design</h3>
               <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                 {portfolioData.hobbies}
               </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-white dark:bg-black rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center text-center hover:bg-zinc-900 dark:hover:bg-white transition-all duration-500 hover:-translate-y-2"
              >
                <stat.icon className="w-8 h-8 text-zinc-400 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 mb-4 transition-colors" />
                <span className="text-4xl font-black text-zinc-900 dark:text-white group-hover:text-white dark:group-hover:text-black mb-1 tracking-tighter transition-colors">
                  {stat.value}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-400 transition-colors">
                  {stat.label}
                </span>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="col-span-2 p-8 bg-zinc-900 dark:bg-white rounded-[2.5rem] text-white dark:text-black relative overflow-hidden group"
            >
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60 mb-2">Current Status</p>
                  <h4 className="text-2xl font-black tracking-tight">Available for hire</h4>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/10 dark:bg-black/10 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
              {/* Decor */}
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/5 dark:bg-black/5 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper for the Arrow Icon which was missing import in the previous thought block but present in code logic
const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default AboutMe;

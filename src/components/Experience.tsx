"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 dark:text-white mb-4 uppercase">
              EXPERIENCE & <span className="text-zinc-400">EDUCATION</span>
            </h2>
            <div className="h-1.5 w-24 bg-zinc-900 dark:bg-white rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Work Experience */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl">
                 <Briefcase className="w-6 h-6 text-zinc-900 dark:text-white" />
               </div>
               <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">Professional Path</h3>
            </div>
            
            <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-[1.35rem] before:w-0.5 before:bg-zinc-100 dark:before:bg-zinc-900">
              {portfolioData.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1.5 w-11 h-11 bg-white dark:bg-black rounded-full border-4 border-zinc-900 dark:border-white z-10 flex items-center justify-center">
                    <div className="w-2 h-2 bg-zinc-900 dark:bg-white rounded-full" />
                  </div>
                  <div className="group p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-500">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-3">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>
                    <h4 className="text-2xl font-black text-zinc-900 dark:text-white mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-500 font-bold text-sm mb-6 uppercase tracking-wider">{exp.company}</p>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl">
                 <GraduationCap className="w-6 h-6 text-zinc-900 dark:text-white" />
               </div>
               <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">Academic Base</h3>
            </div>
            
            <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-[1.35rem] before:w-0.5 before:bg-zinc-100 dark:before:bg-zinc-900">
              {portfolioData.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1.5 w-11 h-11 bg-white dark:bg-black rounded-full border-4 border-zinc-200 dark:border-zinc-800 z-10 flex items-center justify-center">
                    <div className="w-2 h-2 bg-zinc-400 dark:bg-zinc-600 rounded-full" />
                  </div>
                  <div className="group p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-500">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em] mb-3">
                      <Calendar className="w-3 h-3" />
                      {edu.period}
                    </div>
                    <h4 className="text-2xl font-black text-zinc-900 dark:text-white mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-500 font-bold text-sm mb-6 uppercase tracking-wider">{edu.institution}</p>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

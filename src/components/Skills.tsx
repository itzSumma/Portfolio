"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const Skills = () => {
  const categories = ["Frontend", "Backend", "Tools"] as const;

  return (
    <section id="skills" className="py-24 bg-zinc-50 dark:bg-zinc-900/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 dark:text-white mb-4 uppercase">
              Technical <span className="text-zinc-400">Skills</span>
            </h2>
            <div className="h-1.5 w-24 bg-zinc-900 dark:bg-white rounded-full" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-zinc-500 dark:text-zinc-400 text-lg font-medium"
          >
            My toolkit is constantly evolving, focused on modern web standards and efficient performance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl font-black text-zinc-200 dark:text-zinc-800 tabular-nums">
                  0{categoryIndex + 1}
                </span>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-wider">
                  {category}
                </h3>
              </div>

              <div className="space-y-6">
                {portfolioData.skills
                  .filter((skill) => skill.category === category)
                  .map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                    >
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-bold text-zinc-400 tabular-nums">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "circOut" }}
                          className="h-full bg-zinc-900 dark:bg-white rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Marquee or extra decor could go here for a "pro" feel */}
        <div className="mt-24 pt-12 border-t border-zinc-200 dark:border-zinc-800">
           <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
              {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Git", "GitHub"].map((tech) => (
                <span key={tech} className="text-xl md:text-3xl font-black tracking-tighter text-zinc-900 dark:text-white italic">
                  {tech}
                </span>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

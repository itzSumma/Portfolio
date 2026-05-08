"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-left"
          >
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 dark:text-white mb-4 uppercase">
              SELECTED <span className="text-zinc-400">WORKS</span>
            </h2>
            <div className="h-1.5 w-24 bg-zinc-900 dark:bg-white rounded-full" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-zinc-500 dark:text-zinc-400 text-lg font-medium"
          >
            A collection of projects that define my commitment to quality, performance, and user experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                {/* Project Image Placeholder / Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 group-hover:scale-110 transition-transform duration-700" />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                  <div className="flex gap-4">
                    <Link
                      href={project.githubLink}
                      target="_blank"
                      className="p-4 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-all"
                    >
                      <GithubIcon className="w-6 h-6" />
                    </Link>
                    <Link
                      href={project.liveLink}
                      target="_blank"
                      className="p-4 bg-white text-black hover:scale-110 rounded-full transition-all"
                    >
                      <ExternalLink className="w-6 h-6" />
                    </Link>
                  </div>
                </div>

                {/* Tech Badges on image */}
                <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-zinc-900 dark:text-white rounded-lg border border-zinc-200 dark:border-zinc-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 px-4">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter mb-2 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-500 font-medium leading-relaxed max-w-sm mb-6">
                      {project.shortDescription}
                    </p>
                    <div className="flex gap-4">
                      <Link
                        href={project.githubLink}
                        target="_blank"
                        className="px-6 py-2.5 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-xl text-sm font-bold flex items-center gap-2 hover:shadow-lg transition-all active:scale-95"
                      >
                        <GithubIcon className="w-4 h-4" />
                        View Code
                      </Link>
                    </div>
                  </div>
                  <Link
                    href={`/projects/${project.id}`}
                    className="p-4 bg-zinc-100 dark:bg-zinc-900 rounded-2xl group-hover:bg-zinc-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all"
                  >
                    <ArrowUpRight className="w-6 h-6" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
           <Link
             href={portfolioData.contact.social.github}
             target="_blank"
             className="inline-flex items-center gap-2 text-lg font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors group"
           >
             View All Projects 
             <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
           </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;

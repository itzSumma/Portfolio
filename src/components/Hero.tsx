"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Download, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-zinc-100 dark:bg-zinc-900/40 rounded-full blur-[120px]" />
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-zinc-100 dark:bg-zinc-900/40 rounded-full blur-[120px]" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for new projects
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-zinc-900 dark:text-white mb-6 leading-[0.9]">
              {portfolioData.name.split(" ").map((word, i) => (
                <span key={i} className="block">
                  {i === 1 ? (
                    <span className="text-zinc-400">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h1>
            
            <p className="max-w-xl text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
              I'm a <span className="text-zinc-900 dark:text-white font-bold">{portfolioData.designation}</span>. 
              "I build modern and responsive web interfaces."
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="px-8 py-4 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-2xl font-bold flex items-center gap-2 group transition-all"
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="px-8 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-2xl font-bold flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
              >
                Contact
              </motion.a>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <span className="text-sm font-bold uppercase tracking-widest text-zinc-400">Follow Me</span>
              <div className="h-px w-12 bg-zinc-200 dark:bg-zinc-800" />
              <div className="flex gap-4">
                {[
                  { icon: GithubIcon, href: portfolioData.contact.social.github },
                  { icon: LinkedinIcon, href: portfolioData.contact.social.linkedin },
                  { icon: TwitterIcon, href: portfolioData.contact.social.twitter },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-zinc-100 dark:bg-zinc-900 rounded-[3rem] rotate-6 border border-zinc-200 dark:border-zinc-800" />
              <div className="absolute inset-0 bg-white dark:bg-black rounded-[3rem] border border-zinc-200 dark:border-zinc-800 overflow-hidden group">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-transparent to-transparent dark:from-white" />
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <div className="w-full h-full relative border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center gap-4">
                      <div className="w-20 h-20 bg-zinc-50 dark:bg-zinc-900 rounded-full flex items-center justify-center">
                        <span className="text-4xl">👨‍💻</span>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-black uppercase tracking-tighter text-zinc-900 dark:text-white">Profile Image</p>
                        <p className="text-xs text-zinc-500 font-medium mt-1">Ready to be updated</p>
                      </div>
                   </div>
                </div>
                
                {/* Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 right-10 p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-800"
                >
                  <span className="text-2xl">🚀</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-10 left-10 p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-800"
                >
                  <span className="text-2xl">✨</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";
import { ArrowUp } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-900/30 pt-24 pb-12 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="text-3xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase">
              Summa<span className="text-zinc-400">.</span>
            </Link>
            <p className="max-w-sm text-zinc-500 dark:text-zinc-400 text-lg font-medium leading-relaxed">
              Crafting digital excellence through clean code and intuitive design. Let's build the future of the web together.
            </p>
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
                  className="p-3 bg-white dark:bg-black rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-white">Navigation</h4>
            <ul className="space-y-4">
              {["About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/#${item.toLowerCase()}`}
                    className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white font-bold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] text-zinc-900 dark:text-white">Contact</h4>
            <div className="space-y-4">
              <p className="text-zinc-500 dark:text-zinc-400 font-bold">
                {portfolioData.contact.email}
              </p>
              <p className="text-zinc-500 dark:text-zinc-400 font-bold">
                {portfolioData.contact.phone}
              </p>
              <p className="text-zinc-500 dark:text-zinc-400 font-bold">
                Dhaka, Bangladesh
              </p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} {portfolioData.name}. All Rights Reserved.
          </p>
          
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            Back to Top
            <div className="p-2 bg-white dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-lg group-hover:-translate-y-1 transition-transform">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

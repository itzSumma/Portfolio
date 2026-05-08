"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "./SocialIcons";
import { useState } from "react";

const ContactForm = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for reaching out! (Demo Only)");
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white uppercase">
              GET IN <span className="text-zinc-400">TOUCH</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-md text-zinc-500 dark:text-zinc-400 text-lg"
          >
            Have a project in mind? Let’s build something extraordinary together.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT INFO */}
          <div className="space-y-10">

            <div className="flex items-center gap-5">
              <Mail className="text-zinc-400" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-bold">{portfolioData.contact.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <MessageCircle className="text-zinc-400" />
              <div>
                <p className="text-sm text-gray-500">WhatsApp</p>
                <a 
                  href={portfolioData.contact.whatsapp} 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-bold hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors"
                >
                  Message me on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <MapPin className="text-zinc-400" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-bold">Dhaka, Bangladesh</p>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="flex gap-4 pt-6">
              {[
                { icon: GithubIcon, href: portfolioData.contact.social.github },
                { icon: LinkedinIcon, href: portfolioData.contact.social.linkedin },
                { icon: TwitterIcon, href: portfolioData.contact.social.twitter },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 border rounded-xl hover:bg-black hover:text-white transition"
                >
                  <item.icon />
                </a>
              ))}
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              value={formState.name}
              onChange={(e) =>
                setFormState({ ...formState, name: e.target.value })
              }
              className="w-full p-4 border rounded-xl"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={formState.email}
              onChange={(e) =>
                setFormState({ ...formState, email: e.target.value })
              }
              className="w-full p-4 border rounded-xl"
              required
            />

            <textarea
              placeholder="Message"
              value={formState.message}
              onChange={(e) =>
                setFormState({ ...formState, message: e.target.value })
              }
              className="w-full p-4 border rounded-xl h-40"
              required
            />

            <button
              type="submit"
              className="w-full bg-black text-white p-4 rounded-xl flex items-center justify-center gap-2"
            >
              Send Message <Send size={18} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
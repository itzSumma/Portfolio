import { portfolioData } from "@/data/portfolio";

const AboutMe = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1.5 bg-zinc-900 dark:bg-white mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center text-lg">🚀</span>
                My Journey
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg italic">
                {portfolioData.journey}
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center text-lg">🎨</span>
                Beyond Coding
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                {portfolioData.hobbies}
              </p>
            </div>
          </div>

          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 relative">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">Quick Facts</h3>
            <ul className="space-y-4">
              {[
                { label: "Location", value: "Dhaka, Bangladesh" },
                { label: "Work Preference", value: "Remote / Hybrid" },
                { label: "Experience", value: "3+ Years" },
                { label: "Available for", value: "Freelance & Full-time" },
              ].map((fact) => (
                <li key={fact.label} className="flex justify-between items-center py-3 border-b border-zinc-200 dark:border-zinc-800 last:border-0">
                  <span className="text-zinc-500 dark:text-zinc-400 font-medium">{fact.label}</span>
                  <span className="text-zinc-900 dark:text-white font-bold">{fact.value}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 p-6 bg-zinc-900 dark:bg-white rounded-2xl text-white dark:text-black">
              <p className="font-medium text-center uppercase tracking-widest text-xs mb-2 opacity-70">Currently Working On</p>
              <p className="text-lg font-bold text-center">Modern Portfolio Template</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

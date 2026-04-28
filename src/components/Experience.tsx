import { portfolioData } from "@/data/portfolio";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1.5 bg-zinc-900 dark:bg-white mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Work Experience */}
          <div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Work Experience
            </h3>
            <div className="space-y-12 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-zinc-100 dark:before:bg-zinc-800">
              {portfolioData.experience.map((exp, index) => (
                <div key={index} className="relative pl-12">
                  <div className="absolute left-0 top-1 w-8 h-8 bg-zinc-900 dark:bg-white rounded-full border-4 border-white dark:border-black z-10"></div>
                  <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                    <span className="text-sm font-bold text-zinc-500 mb-1 block uppercase tracking-wider">{exp.period}</span>
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{exp.role}</h4>
                    <p className="text-zinc-600 dark:text-zinc-400 font-medium mb-4">{exp.company}</p>
                    <p className="text-zinc-500 dark:text-zinc-500 text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8 flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l9-5-9-5-9 5 9 5zm0 0v6m0 7l-3-3m3 3l3-3" />
              </svg>
              Education
            </h3>
            <div className="space-y-12 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-zinc-100 dark:before:bg-zinc-800">
              {portfolioData.education.map((edu, index) => (
                <div key={index} className="relative pl-12">
                  <div className="absolute left-0 top-1 w-8 h-8 bg-zinc-100 dark:bg-zinc-800 rounded-full border-4 border-white dark:border-black z-10"></div>
                  <div className="p-6 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                    <span className="text-sm font-bold text-zinc-500 mb-1 block uppercase tracking-wider">{edu.period}</span>
                    <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">{edu.degree}</h4>
                    <p className="text-zinc-600 dark:text-zinc-400 font-medium mb-4">{edu.institution}</p>
                    <p className="text-zinc-500 dark:text-zinc-500 text-sm leading-relaxed">{edu.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

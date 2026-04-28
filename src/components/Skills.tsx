import { portfolioData } from "@/data/portfolio";

const Skills = () => {
  const categories = ["Frontend", "Backend", "Tools"] as const;

  return (
    <section id="skills" className="py-20 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Technical Expertise
          </h2>
          <div className="w-20 h-1.5 bg-zinc-900 dark:bg-white mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {categories.map((category) => (
            <div key={category} className="space-y-8">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white uppercase tracking-widest border-l-4 border-zinc-900 dark:border-white pl-4">
                {category}
              </h3>
              <div className="space-y-6">
                {portfolioData.skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-bold text-zinc-700 dark:text-zinc-300">{skill.name}</span>
                        <span className="text-sm font-medium text-zinc-500">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-zinc-900 dark:bg-white rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Props {
  params: {
    id: string;
  };
}

// Next.js 15+ params are async, but for a simple template we'll handle it carefully
export default async function ProjectDetails({ params }: any) {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans text-zinc-900 dark:text-zinc-50">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-8 transition-colors group"
          >
            <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Projects
          </Link>

          <header className="mb-12">
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span key={tech} className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 rounded-lg">
                  {tech}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-zinc-900 dark:text-white mb-6">
              {project.name}
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.shortDescription}
            </p>
          </header>

          <div className="aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-[3rem] mb-16 overflow-hidden border border-zinc-200 dark:border-zinc-800">
            <div className="w-full h-full bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center">
               <span className="text-zinc-400 font-bold uppercase tracking-widest">Project Screenshot</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-12">
              <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Project Overview</h2>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
                  {project.description}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Key Challenges</h2>
                <div className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                   <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed italic">
                    {project.challenges}
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Future Improvements</h2>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {project.futurePlans}
                </p>
              </section>
            </div>

            <div className="space-y-8">
              <div className="p-8 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-3xl shadow-xl">
                <h3 className="text-lg font-bold mb-6 uppercase tracking-widest text-zinc-400 dark:text-zinc-500">Project Links</h3>
                <div className="space-y-4">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    className="flex items-center justify-between w-full p-4 bg-white/10 dark:bg-black/5 rounded-2xl hover:bg-white/20 dark:hover:bg-black/10 transition-colors group"
                  >
                    <span className="font-bold">Live Preview</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    className="flex items-center justify-between w-full p-4 bg-white/10 dark:bg-black/5 rounded-2xl hover:bg-white/20 dark:hover:bg-black/10 transition-colors group"
                  >
                    <span className="font-bold">Source Code</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  </a>
                </div>
              </div>

              <div className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                <h3 className="text-sm font-bold mb-4 uppercase tracking-widest text-zinc-400">Stack Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-sm font-medium text-zinc-900 dark:text-white px-3 py-1 bg-white dark:bg-black rounded-lg border border-zinc-200 dark:border-zinc-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

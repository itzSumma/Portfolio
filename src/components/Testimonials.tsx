const testimonials = [
  {
    quote: "This template is a game changer. The code is clean, and the design is top-notch. Highly recommended!",
    author: "Alex Rivera",
    role: "Full-stack Developer",
    avatar: "AR",
  },
  {
    quote: "I was able to launch my portfolio in a single afternoon. The Tailwind integration is seamless.",
    author: "Sarah Chen",
    role: "Product Designer",
    avatar: "SC",
  },
  {
    quote: "The best starting point for any Next.js project. It saves so much time on boilerplate.",
    author: "Michael Ross",
    role: "Tech Lead",
    avatar: "MR",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Loved by developers worldwide
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            See what our community has to say about their experience with our template.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="p-8 border border-zinc-200 dark:border-zinc-800 rounded-3xl flex flex-col justify-between"
            >
              <p className="text-lg text-zinc-600 dark:text-zinc-300 italic mb-8">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-zinc-900 text-white dark:bg-white dark:text-black rounded-full flex items-center justify-center font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white leading-tight">
                    {t.author}
                  </h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

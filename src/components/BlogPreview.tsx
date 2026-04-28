const posts = [
  {
    title: "Mastering Tailwind CSS",
    excerpt: "Learn the advanced techniques to build stunning interfaces with Tailwind CSS.",
    date: "April 20, 2026",
    category: "Design",
  },
  {
    title: "Next.js 15 Deep Dive",
    excerpt: "Explore the new features and performance improvements in the latest Next.js release.",
    date: "April 15, 2026",
    category: "Development",
  },
  {
    title: "The Future of Web Apps",
    excerpt: "What to expect in the next decade of web development and user experience.",
    date: "April 10, 2026",
    category: "Future",
  },
];

const BlogPreview = () => {
  return (
    <section id="blog" className="py-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Latest from the blog
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Stay updated with the latest trends and tutorials.
            </p>
          </div>
          <button className="hidden md:block text-sm font-bold border-b-2 border-zinc-900 dark:border-white pb-1">
            View all posts
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group cursor-pointer"
            >
              <div className="aspect-video bg-zinc-100 dark:bg-zinc-900 rounded-3xl mb-6 overflow-hidden">
                <div className="w-full h-full group-hover:scale-105 transition-transform duration-500 bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900" />
              </div>
              <div className="flex items-center gap-3 text-xs font-bold text-zinc-500 mb-3 uppercase tracking-wider">
                <span>{post.date}</span>
                <span>•</span>
                <span className="text-zinc-900 dark:text-white">{post.category}</span>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                {post.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;

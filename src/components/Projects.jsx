const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured online store built with React and Node.js, featuring real-time inventory management, Stripe payments, and an admin dashboard.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    emoji: '🛍️',
    live: '#',
    github: '#',
  },
  {
    title: 'Task Management App',
    description:
      'A collaborative productivity tool with drag-and-drop boards, real-time updates via WebSockets, and team workspace support.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Socket.io'],
    emoji: '📋',
    live: '#',
    github: '#',
  },
  {
    title: 'Weather Dashboard',
    description:
      'An interactive weather application with animated visualizations, 7-day forecasts, and geolocation support using OpenWeather API.',
    tags: ['React', 'Recharts', 'REST API', 'CSS3'],
    emoji: '🌦️',
    live: '#',
    github: '#',
  },
  {
    title: 'Dev Blog Platform',
    description:
      'A markdown-powered blog platform with syntax highlighting, dark mode, RSS feed, and SEO optimization built with Next.js.',
    tags: ['Next.js', 'MDX', 'Tailwind CSS', 'SEO'],
    emoji: '✍️',
    live: '#',
    github: '#',
  },
  {
    title: 'Real-Time Chat',
    description:
      'A scalable messaging app with rooms, direct messages, file uploads, and read receipts, powered by Socket.io and Redis.',
    tags: ['React', 'Socket.io', 'Redis', 'Express'],
    emoji: '💬',
    live: '#',
    github: '#',
  },
  {
    title: 'Portfolio Website',
    description:
      'This very portfolio — a clean, responsive personal site built with React, Vite, and Tailwind CSS, showcasing my work and skills.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    emoji: '🚀',
    live: '#',
    github: 'https://github.com/rupace10/portfolio',
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-white dark:bg-gray-900"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A selection of projects I&apos;ve built — from side experiments to
            production apps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-shadow flex flex-col"
            >
              {/* Card header */}
              <div className="bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950 p-8 text-center text-5xl">
                {project.emoji}
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.live}
                    className="flex-1 text-center px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 text-center px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-white dark:bg-gray-900"
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Avatar placeholder */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 flex items-center justify-center text-7xl shadow-2xl">
              👨‍💻
            </div>
            <div className="absolute -bottom-3 -right-3 bg-indigo-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg">
              Open to work
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
            I&apos;m a passionate full-stack developer with a love for building
            beautiful and functional web applications. I enjoy turning complex
            problems into simple, elegant solutions.
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            When I&apos;m not coding, you&apos;ll find me exploring new
            technologies, contributing to open-source projects, or sipping
            coffee while reading tech blogs.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Name', value: 'Rupace' },
              { label: 'Location', value: 'Remote / Worldwide' },
              { label: 'Experience', value: '3+ Years' },
              { label: 'Availability', value: 'Freelance / Full-time' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                  {item.label}
                </span>
                <span className="text-gray-700 dark:text-gray-300">{item.value}</span>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-block mt-8 px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow hover:bg-indigo-700 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
}

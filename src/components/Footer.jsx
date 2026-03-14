export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 text-center">
      <p className="text-gray-500 dark:text-gray-400 text-sm">
        © {year} Rupace. Built with{' '}
        <span className="text-indigo-600 dark:text-indigo-400 font-medium">React</span> &amp;{' '}
        <span className="text-indigo-600 dark:text-indigo-400 font-medium">Tailwind CSS</span>.
      </p>
      <div className="flex justify-center gap-6 mt-4">
        <a
          href="https://github.com/rupace10"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/rupace10"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

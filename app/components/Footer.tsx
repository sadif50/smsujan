export const Footer= () => (
  <footer className="bg-gray-800/90 backdrop-blur-lg text-white py-8 text-center text-sm rounded-t-2xl border-t border-gray-100/10" role="contentinfo">
    <div className="max-w-6xl mx-auto px-4">
      <p className="text-gray-300/90 font-medium tracking-wide mb-2">
        &copy; {new Date().getFullYear()} S. M. Sujan. All rights reserved.
      </p>
      
      <div className="w-32 h-0.5 mx-auto bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent my-4" />
      
      <p className="mt-3 text-gray-400/90 flex items-center justify-center gap-2">
        <span>Designed with</span>
        <span className="inline-block animate-pulse text-pink-500/90">❤</span>
        <span>by</span>
        <a
          href="https://github.com/sadif50"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 hover:from-indigo-300 hover:to-purple-300 transition-all duration-300"
        >
          S M Sujan
        </a>
      </p>

      <p className="mt-3 text-gray-400/90">
        Built with{' '}
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 hover:text-indigo-300"
        >
          Next.js
        </a>{' '}
        &{' '}
        <a
          href="https://tailwindcss.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 hover:text-indigo-300"
        >
          Tailwind CSS
        </a>
      </p>
    </div>
  </footer>
);

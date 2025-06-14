interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

import { Particles } from "../Particles";

export const Hero = ({ onScrollToSection }: HeroProps) => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Particles animation */}
    <Particles />
    
    {/* Enhanced animated gradient blobs with larger size and more subtle animation */}
    <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-300/40 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-2000 dark:bg-purple-900/20" />
    <div className="absolute top-0 -right-4 w-96 h-96 bg-yellow-300/40 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob animation-delay-4000 dark:bg-yellow-900/20" />
    <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-300/40 rounded-full mix-blend-multiply filter blur-2xl opacity-60 animate-blob dark:bg-pink-900/20" />
    {/* Additional subtle background elements */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-white/10 dark:from-transparent dark:via-black/5 dark:to-black/10" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_50%)]" />{" "}
    <div className="relative z-10 text-center px-8 max-w-4xl mx-auto fade-in">
      <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 [text-wrap:balance] leading-tight">
        Hi, I&apos;m Sujan 👋
      </h1>
      <p className="text-xl md:text-2xl text-gray-700 mb-6 dark:text-gray-300 max-w-2xl mx-auto [text-wrap:balance] leading-relaxed">
        Full Stack Developer & AI Enthusiast
      </p>

      <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed [text-wrap:balance]">
        Proficient in JavaScript and TypeScript with expertise in modern
        frontend frameworks including React, Next.js, Vue, and Nuxt. Experienced
        in designing and implementing scalable backend systems using Node.js,
        Express, GraphQL, and Sequelize with PostgreSQL. Skilled in API
        integration, authentication systems, and serverless deployment.
        Currently deepening specialization in AI-driven backend architectures,
        ML model integration, and SaaS-focused solutions.
      </p>

      <div className="flex flex-wrap justify-center gap-6">
        <button
          onClick={() => onScrollToSection("skills")}
          className="px-7 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 text-white font-semibold rounded-full shadow-xl hover:from-indigo-700 hover:to-purple-700 dark:hover:from-indigo-600 dark:hover:to-purple-600 transition-transform duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-300 dark:focus:ring-purple-400"
        >
          🚀 View Skills
        </button>
        <button
          onClick={() => onScrollToSection("contact")}
          className="px-7 py-3 bg-white dark:bg-transparent border-2 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 font-semibold rounded-full shadow-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-transform duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-400"
        >
          ✉️ Contact Me
        </button>
      </div>
    </div>
  </section>
);

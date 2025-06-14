import { Mail, Linkedin, Github } from "lucide-react";

export const Contact = () => (
  <section
    id="contact"
    className="py-20 bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-lg mt-8 px-6 md:px-10 mb-8"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10 border-b-2 border-indigo-600/30 pb-4">
      Get In Touch
    </h2>
    <div className="max-w-xl mx-auto text-center text-lg text-gray-300">
      <p className="mb-8">
        I&apos;m always open to new opportunities, collaborations, or just a
        friendly chat. Feel free to reach out!
      </p>
      <div className="flex justify-center space-x-6 mb-8">
        {" "}
        <a
          href="mailto:smsujon50@gmail.com"
          className="flex items-center space-x-3 px-6 py-4 backdrop-blur-lg bg-white/10 rounded-xl border border-gray-100/10 hover:bg-white/20 hover:border-indigo-200/30 shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.1)] transition-all duration-300 group hover:-translate-y-1"
          aria-label="Email me"
        >
          <Mail className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
          <span className="hidden sm:inline text-gray-300">
            smsujon50@gmail.com
          </span>
        </a>{" "}
        <a
          href="https://www.linkedin.com/in/sadif50/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-3 px-6 py-4 backdrop-blur-lg bg-white/10 rounded-xl border border-gray-100/10 hover:bg-white/20 hover:border-indigo-200/30 shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.1)] transition-all duration-300 group hover:-translate-y-1"
          aria-label="Connect on LinkedIn"
        >
          <Linkedin className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
          <span className="hidden sm:inline text-gray-300">LinkedIn</span>
        </a>
        <a
          href="https://github.com/sadif50"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-3 px-6 py-4 backdrop-blur-lg bg-white/10 rounded-xl border border-gray-100/10 hover:bg-white/20 hover:border-indigo-200/30 shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.1)] transition-all duration-300 group hover:-translate-y-1"
          aria-label="View my GitHub"
        >
          <Github className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
          <span className="hidden sm:inline text-gray-300">GitHub</span>
        </a>
      </div>
    </div>
  </section>
);

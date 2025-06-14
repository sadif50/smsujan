import React from 'react';

interface ExperienceItem {
    title: string;
    company: string;
    duration: string;
    description: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Senior Software Engineer",
    company: "OctiDev",
    duration: "January 2025 – Present",
    description: [
      "Leading frontend development using React, Next.js, Remix.js, Shopify Polaris and Tailwind CSS",
      "Architecting backend services with Node.js, GraphQL, Sequelize ORM, and PostgreSQL",
      "Building and maintaining Shopify embedded apps using Remix and Shopify Admin API",
      "Implementing Theme App Extensions and custom Shopify integrations",
      "Integrating secure authentication and mailing systems using Auth.js and Resend",
      "Implementing Jest + React Testing Library for unit and integration tests",
      "Optimizing performance, and accessibility across multiple web apps",
      "Mentoring junior engineers and improving code quality through peer reviews",
    ],
  },
  {
    title: "Software Engineer",
    company: "Zenixnow Technologies",
    duration: "January 2023 – December 2024",
    description: [
      "Built dynamic React.js, Next.js & Vue.js, Nuxt.js interfaces",
      "Developed and maintained Node.js backend services with PostgreSQL and Sequelize ORM",
      "Implemented GraphQL APIs for efficient data fetching and manipulation",
      "Created reusable UI components and libraries for consistent design patterns",
      "Integrated third-party APIs and services for enhanced functionality",
      "Optimized application performance and scalability",
      "Conducted code reviews and provided mentorship to junior developers",
      "Ensured code quality through unit and integration testing with Jest",
      "Collaborated with backend, QA, and design teams",
    ],
  },
  {
    title: "Web Designer & Frontend Developer",
    company: "Freelance IT Lab",
    duration: "April 2018 – March 2020",
    description: [
      "Delivered responsive websites using HTML, CSS, Bootstrap 3/4, and jQuery",
      "Developed PHP + Laravel frontend modules",
      "Created reusable UI components and documentation for future scalability",
    ],
  },
];
  

export default function Experience() {
    return (        <section id="experience" className="py-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-xl shadow-lg mt-8 px-6 md:px-10 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,rgba(79,70,229,0.1),transparent)]" />
            <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
            
            <div className="max-w-6xl mx-auto px-4 relative z-10">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent mb-12 text-center pb-4 border-b-2 border-indigo-100 dark:border-indigo-800/30">
                    Professional Experience
                </h2>
                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <div key={index} className="backdrop-blur-lg bg-white/30 dark:bg-white/5 rounded-xl p-8 hover:bg-white/40 dark:hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 border border-indigo-100/20 dark:border-indigo-500/20 shadow-lg hover:shadow-indigo-500/10">                            <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-700 to-purple-700 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">{exp.title}</h3>
                            <p className="text-indigo-600 dark:text-indigo-400 mt-2 font-medium">{exp.company}</p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">{exp.duration}</p>
                            <ul className="mt-6 space-y-3">
                                {exp.description.map((item, idx) => (
                                    <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                                        <span className="text-indigo-500 dark:text-indigo-400 mr-3 text-lg">•</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

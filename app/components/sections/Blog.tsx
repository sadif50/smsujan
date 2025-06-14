import React from 'react';
import Image from 'next/image';

interface BlogPost {
    title: string;
    description: string;
    date: string;
    readTime: string;
    image: string;
    link: string;
}

const blogPosts: BlogPost[] = [
    {
        title: "Building Modern Web Applications",
        description: "Exploring the latest trends and best practices in web development",
        date: "2024-01-15",
        readTime: "5 min read",
        image: "/blog/modern-web.jpg",
        link: "/blog/modern-web"
    }
    // Add more blog posts as needed
];

export default function Blog() {
    return (        <section id="blog" className="py-20 bg-gradient-to-br from-purple-50/90 via-indigo-50/90 to-pink-50/90 dark:from-purple-950/50 dark:via-indigo-950/50 dark:to-pink-950/50 backdrop-blur-lg rounded-xl shadow-lg mt-8 px-6 md:px-10">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 mb-12 text-center pb-4 border-b-2 border-purple-100 dark:border-purple-800/30">
                    Latest Blog Posts
                </h2>                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (                        <article 
                            key={index}
                            className="group bg-white dark:bg-gray-800/50 rounded-2xl overflow-hidden hover:transform hover:-translate-y-1 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/10 border border-purple-100/20 dark:border-purple-500/20"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/30 transition-all duration-300" />
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    <span className="font-medium">{post.date}</span>
                                    <span className="bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-full text-purple-700 dark:text-purple-300">{post.readTime}</span>
                                </div>
                                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-700 to-indigo-700 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-indigo-600 dark:group-hover:from-purple-300 dark:group-hover:to-indigo-300 transition-all duration-300 mb-2">
                                    {post.title}
                                </h3>                                <p className="text-gray-600 dark:text-gray-300 mb-6">
                                    {post.description}
                                </p>
                                <a 
                                    href={post.link}
                                    className="inline-flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium group/link"
                                >
                                    Read more <span className="inline-block transform translate-x-0 group-hover/link:translate-x-1 transition-transform duration-200 ml-1">→</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

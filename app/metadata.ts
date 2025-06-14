import { Metadata } from 'next';

const defaultMetadata: Metadata = {
  metadataBase: new URL("https://smsujan.netlify.app"),
  title: {
    default: "S M Sujan - Full Stack Developer & AI Enthusiast",
    template: "%s | S M Sujan",
  },
  description:
    "Senior Software Engineer specialized in building performant web applications with React, Next.js, Remix.js and Node.js. Expertise in both frontend and backend development, with a growing focus on AI integration.",
  applicationName: "S M Sujan Portfolio",
  authors: [{ name: "S M Sujan", url: "https://github.com/sadif50" }],
  generator: "Next.js",
  keywords: [
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Expert",
    "Remix.js Developer",
    "Node.js Engineer",
    "Senior Software Engineer",
    "Web Developer",
    "Frontend Engineer",
    "Backend Engineer",
    "Shopify Developer",
    "Node.js Developer",
    "AI Development",
    "Web Development",
    "Frontend Development",
    "Backend Development",
    "Shopify Development",
    "TypeScript Expert",
    "JavaScript Developer",
    "PostgreSQL Database",
    "GraphQL API",
    "API Development",
    "UI/UX Development",
    "Modern Web Applications",
    "Performance Optimization",
    "Responsive Design",
    "Web Architecture",
    "Technical Leadership",
    "Team Lead",
    "Software Architecture",
    "Cloud Computing",
    "Progressive Web Apps",
  ],
  creator: "S M Sujan",
  publisher: "S M Sujan",
  category: "Technology",
  classification: "Portfolio",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://smsujan.netlify.app",
    languages: {
      "en-US": "https://smsujan.netlify.app",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://smsujan.netlify.app",
    siteName: "S M Sujan Portfolio",
    title: "S M Sujan - Full Stack Developer & AI Enthusiast",
    description:
      "Senior Software Engineer specialized in building performant web applications with React, Next.js, and Node.js. Expertise in both frontend and backend development, with a growing focus on AI integration.",
    images: [
      {
        url: "https://smsujan.netlify.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "S M Sujan - Full Stack Developer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@smsujan",
    creator: "@smsujan",
    title: "S M Sujan - Full Stack Developer & AI Enthusiast",
    description:
      "Senior Software Engineer specialized in building performant web applications with React, Next.js, and Node.js. Expertise in both frontend and backend development, with a growing focus on AI integration.",
    images: ["https://smsujan.netlify.app/twitter-image.png"],
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  verification: {
    google: "your-google-site-verification",
    other: {
      "msvalidate.01": "your-bing-site-verification",
      "yandex-verification": "your-yandex-verification",
      "baidu-site-verification": "your-baidu-verification",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png" },
      { url: "/apple-icon-180.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#4F46E5",
      },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "S M Sujan",
    startupImage: [
      "/apple-splash-2048-2732.png",
      "/apple-splash-1668-2224.png",
      "/apple-splash-1536-2048.png",
      "/apple-splash-1125-2436.png",
    ],
  },
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
    url: true,
  },
};

export default defaultMetadata;

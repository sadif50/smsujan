import { GitHubIcon } from "@/components/icons/github";
import { LinkedInIcon } from "@/components/icons/linkedin";
import { XIcon } from "@/components/icons/x";
import { CSSIcon } from "@/components/icons/tags/css";
import { HTMLIcon } from "@/components/icons/tags/html";
import { JavaScriptIcon } from "@/components/icons/tags/javascript";
import { NextJSIcon } from "@/components/icons/tags/nextjs";
import { OpenAIIcon } from "@/components/icons/tags/openai";
import { ReactIcon } from "@/components/icons/tags/react";
import { SWCIcon } from "@/components/icons/tags/swc";
import { TypeScriptIcon } from "@/components/icons/tags/typescript";
import { ViteIcon } from "@/components/icons/tags/vite";
import { ShadcnIcon } from "@/components/icons/tags/shadcn-ui";
import { TailwindCSSIcon } from "@/components/icons/tags/tailwind-css";
import { AstroIcon } from "@/components/icons/tags/astro";
import { SvelteIcon } from "@/components/icons/tags/svelte";
import { NodeJSIcon } from "@/components/icons/tags/nodejs";
import { VitestIcon } from "@/components/icons/tags/vitest";
import { BootstrapIcon } from "@/components/icons/tags/bootstrap";
import { SupabaseIcon } from "@/components/icons/tags/supabase";
import { ReduxIcon } from "@/components/icons/tags/redux";
import { PNPMIcon } from "@/components/icons/tags/pnpm";
import { VercelIcon } from "@/components/icons/tags/vercel";
import { BasehubIcon } from "@/components/icons/tags/basehub";
import { GraphQLIcon } from "@/components/icons/tags/graphql";
import {
  BotIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  FileTextIcon,
  FlaskConicalIcon,
  LayersIcon,
  LeafIcon,
  LinkIcon,
  MailIcon,
  MountainIcon,
  ServerIcon,
  ShoppingBagIcon,
} from "lucide-react";
import type { IconComponent } from "@/types";

export const AVATAR = {
  name: "S M SUJAN",
  initials: "SM",
};

export const LINKS = [
  {
    title: "GitHub",
    url: "https://github.com/sadif50",
    icon: GitHubIcon,
  },
  {
    title: "LinkedIn",
    url: "https://linkedin.com/in/sadif50",
    icon: LinkedInIcon,
  },
  {
    title: "X (Twitter)",
    url: "https://x.com/sadif50",
    icon: XIcon,
  },
  {
    title: "Email",
    url: "mailto:smsujon50@gmail.com",
    icon: MailIcon,
  },
  {
    title: "CV (Resume)",
    url: "https://drive.google.com/file/d/1LSFQacWEFmTYxxvdEi8Bh5t4D2jZepMt/view?usp=sharing",
    icon: FileTextIcon,
  },
];

export const iconMap: Record<string, IconComponent> = {
  CSSIcon,
  HTMLIcon,
  JavaScriptIcon,
  NextJSIcon,
  OpenAIIcon,
  ReactIcon,
  SWCIcon,
  TypeScriptIcon,
  ViteIcon,
  ShadcnIcon,
  TailwindCSSIcon,
  AstroIcon,
  SvelteIcon,
  NodeJSIcon,
  VitestIcon,
  BootstrapIcon,
  SupabaseIcon,
  ReduxIcon,
  PNPMIcon,
  VercelIcon,
  BasehubIcon,
  GraphQLIcon,
  // Generic glyphs for tools without a dedicated brand icon
  ShopifyIcon: ShoppingBagIcon,
  PrismaIcon: LayersIcon,
  PostgreSQLIcon: DatabaseIcon,
  MongoDBIcon: LeafIcon,
  ExpressIcon: ServerIcon,
  PuppeteerIcon: BotIcon,
  JestIcon: FlaskConicalIcon,
  NuxtIcon: MountainIcon,
  NetlifyIcon: CloudIcon,
  DefaultIcon: CodeIcon,
};

export const BLOG_POSTS = [
  {
    id: "1",
    slug: "getting-started-with-nextjs-14",
    title: "Getting Started with Next.js 14: A Complete Guide",
    excerpt:
      "Learn how to build modern web applications with Next.js 14, covering the latest features and best practices.",
    content: `# Getting Started with Next.js 14: A Complete Guide

Next.js 14 brings exciting new features and improvements that make building React applications even more powerful and developer-friendly. In this comprehensive guide, we'll explore the key features and how to get started.

## What's New in Next.js 14

### 1. Turbopack (Stable)
Next.js 14 comes with Turbopack, a Rust-based bundler that's significantly faster than Webpack. This means faster development builds and improved developer experience.

### 2. Server Actions (Stable)
Server Actions are now stable, allowing you to run server-side logic directly from your React components without needing to create API routes.

### 3. Partial Prerendering (Preview)
This experimental feature allows you to prerender parts of your page while keeping other parts dynamic.

## Getting Started

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## Key Features to Explore

- **App Router**: The new routing system based on the file system
- **React Server Components**: Render components on the server
- **Streaming**: Progressive rendering for better user experience
- **Built-in SEO**: Metadata API for better search engine optimization

Next.js 14 continues to be the go-to framework for production-ready React applications.`,
    publishedAt: "2025-08-15T10:00:00Z",
    author: "S M SUJAN",
    tags: ["Next.js", "React", "Web Development", "JavaScript"],
    readTime: 5,
    featured: false,
  },
  {
    id: "2",
    slug: "typescript-tips-for-react-developers",
    title: "TypeScript Tips for React Developers",
    excerpt:
      "Essential TypeScript patterns and tips that every React developer should know to write better, type-safe code.",
    content: `# TypeScript Tips for React Developers

TypeScript has become an essential tool for React development, providing type safety and better developer experience. Here are some essential tips every React developer should know.

## 1. Proper Component Typing

\`\`\`typescript
interface ButtonProps {
  children: React.ReactNode
  onClick: () => void
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false 
}) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {children}
    </button>
  )
}
\`\`\`

## 2. State Management with TypeScript

When using useState with complex types, always be explicit:

\`\`\`typescript
interface User {
  id: number
  name: string
  email: string
}

const [user, setUser] = useState<User | null>(null)
\`\`\`

## 3. Event Handlers

Properly type your event handlers:

\`\`\`typescript
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setQuery(e.target.value)
}

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  // Handle form submission
}
\`\`\`

## 4. Generic Components

Create reusable components with generics:

\`\`\`typescript
interface ListProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
}

function List<T>({ items, renderItem }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  )
}
\`\`\`

These patterns will help you write more maintainable and type-safe React applications.`,
    publishedAt: "2025-07-10T14:30:00Z",
    author: "S M SUJAN",
    tags: ["TypeScript", "React", "Web Development", "JavaScript"],
    readTime: 7,
    featured: false,
  },
  {
    id: "3",
    slug: "building-scalable-shopify-apps",
    title: "Building Scalable Shopify Apps: Best Practices",
    excerpt:
      "Learn the best practices for developing robust and scalable Shopify applications that can handle enterprise-level traffic.",
    content: `# Building Scalable Shopify Apps: Best Practices

Building Shopify apps that can scale to serve thousands of merchants requires careful planning and adherence to best practices. Here's what I've learned from building production Shopify apps.

## Architecture Considerations

### 1. Database Design
- Use proper indexing for frequently queried fields
- Implement database connection pooling
- Consider read replicas for read-heavy operations

### 2. API Rate Limiting
Shopify has strict rate limits. Implement proper queuing:

\`\`\`javascript
const Queue = require('bull')
const webhookQueue = new Queue('webhook processing')

webhookQueue.process(async (job) => {
  const { shopDomain, webhookData } = job.data
  // Process webhook with rate limiting in mind
  await processWebhook(shopDomain, webhookData)
})
\`\`\`

### 3. Webhook Management
- Always verify webhook authenticity
- Implement idempotency to handle duplicate webhooks
- Use queues for heavy processing

## Performance Optimization

### 1. Caching Strategy
- Cache frequently accessed data
- Use Redis for session management
- Implement cache invalidation strategies

### 2. GraphQL Optimization
- Use fragments to reduce query complexity
- Implement proper error handling
- Batch operations when possible

## Security Best Practices

1. **Always verify webhooks**
2. **Use HTTPS everywhere**
3. **Implement proper session management**
4. **Validate all user inputs**
5. **Use environment variables for secrets**

## Monitoring and Logging

Implement comprehensive monitoring:
- Application performance monitoring (APM)
- Error tracking
- Business metrics tracking
- User behavior analytics

Building scalable Shopify apps requires attention to these details from the start.`,
    publishedAt: "2025-06-05T09:15:00Z",
    author: "S M SUJAN",
    tags: ["Shopify", "Node.js", "Scalability", "E-commerce"],
    readTime: 8,
    featured: false,
  },
  {
    id: "4",
    slug: "ai-powered-development-tools-2025",
    title: "AI-Powered Development Tools Transforming Code in 2025",
    excerpt:
      "Explore the latest AI tools revolutionizing software development, from GitHub Copilot to AI-driven testing and deployment automation.",
    content: `# AI-Powered Development Tools Transforming Code in 2025

The software development landscape has been dramatically transformed by AI tools in 2025. As someone working in the industry, I've witnessed firsthand how these tools are reshaping our daily workflows and productivity.

## The Current AI Development Ecosystem

### 1. GitHub Copilot and Code Generation
GitHub Copilot has evolved beyond simple autocomplete to provide:
- **Contextual code suggestions** that understand your entire codebase
- **Test generation** for better code coverage
- **Documentation writing** that stays in sync with your code
- **Bug detection** and automatic fixes

### 2. AI-Powered Testing Tools
Modern AI testing tools can:
- Generate comprehensive test suites automatically
- Predict potential edge cases
- Perform visual regression testing
- Optimize test execution order for faster CI/CD

\`\`\`javascript
// AI can generate tests like this automatically
describe('UserService', () => {
  it('should handle edge case for empty user data', async () => {
    const result = await userService.validateUser({})
    expect(result.isValid).toBe(false)
    expect(result.errors).toContain('name is required')
  })
})
\`\`\`

## Impact on Development Productivity

### Developer Experience Improvements
- **40% faster coding** for routine tasks
- **Reduced context switching** with intelligent suggestions
- **Better code quality** through AI-powered reviews
- **Faster onboarding** for new team members

### Code Review and Quality
AI tools now assist with:
- Automated code reviews that catch security vulnerabilities
- Performance optimization suggestions
- Code style consistency enforcement
- Documentation gaps identification

## Best Practices for AI-Assisted Development

### 1. Trust but Verify
- Always review AI-generated code
- Test thoroughly before production deployment
- Understand the logic, don't just copy-paste

### 2. Use AI as a Pair Programming Partner
- Leverage AI for brainstorming solutions
- Use it to explore alternative approaches
- Let AI handle boilerplate while you focus on architecture

### 3. Maintain Human Oversight
- Keep domain expertise at the center
- Make architectural decisions yourself
- Ensure code aligns with business requirements

## Looking Ahead

The future of AI in development looks even more promising:
- **AI-driven deployment strategies** that optimize for performance
- **Intelligent monitoring** that predicts issues before they occur
- **Automated security patching** with minimal human intervention

As we embrace these tools, the key is finding the right balance between AI assistance and human creativity. The goal isn't to replace developers but to amplify our capabilities and free us to focus on solving complex problems.

The developers who thrive in 2025 and beyond will be those who learn to work effectively with AI as a powerful collaborator.`,
    publishedAt: "2025-09-10T16:20:00Z",
    author: "S M SUJAN",
    tags: [
      "AI",
      "Developer Tools",
      "Productivity",
      "GitHub Copilot",
      "Automation",
    ],
    readTime: 6,
    featured: false,
  },
  {
    id: "5",
    slug: "journey-frontend-to-full-stack",
    title: "My Journey from Frontend Developer to Full-Stack Engineer",
    excerpt:
      "A candid story of moving from UI-focused work to owning systems end-to-end — practical lessons, key moments, and what full‑stack really means.",
    content: `# My Journey from Frontend Developer to Full-Stack Engineer

I started out focused on the frontend — building interfaces, improving user experiences, and enjoying the visual side of development. Over time, I realized I wanted to understand and shape more than what users see. I wanted to design how the whole system works.

That curiosity slowly pushed me toward the backend.

I began learning Node.js, Express, GraphQL, Prisma, PostgreSQL, and API design. I started taking ownership of backend tasks at work—first small features, then full modules, and eventually complete systems.

## Pivotal Moments

- Building full features in Shopify apps using Remix, GraphQL, Prisma
- Designing backend logic for PodcastingBox, including voice processing, Stripe payments & audio workflows
- Leading backend development for abandoned cart automation in SpeedCart
- Working on scalable architectures and mentoring junior devs

Today, I work comfortably across the stack — from UI to database modeling to system architecture.

The shift changed how I think as an engineer. Being full‑stack isn’t about knowing everything. It’s about staying curious, adapting quickly, and being willing to learn continuously.

I’m still learning and improving. If you’re transitioning too, keep going — small steps compound. Feel free to reach out; I’m always happy to share and learn.
`,
    publishedAt: "2025-12-06T12:00:00Z",
    author: "S M SUJAN",
    tags: [
      "Career",
      "Full-Stack",
      "Frontend",
      "Backend",
      "Node.js",
      "Remix",
      "Prisma",
      "GraphQL",
    ],
    readTime: 5,
    featured: true,
  },
  {
    id: "6",
    slug: "interview-communication-growth",
    title: "What a Non-Technical Interview Taught Me About Communication",
    excerpt:
      "A candid reflection on a non-technical interview that exposed a communication gap — what went wrong, what I learned, and how I’m fixing it.",
    content: `# What a Non-Technical Interview Taught Me About Communication

Recently, I went through an interview that wasn’t technical at all.  
No JavaScript questions. No React problems. No system design.

It was purely about communication — how I think, how I explain ideas, and how I express myself in English under pressure.

And honestly, it didn’t go well.

## What Went Wrong

I realized something uncomfortable during the interview.  
While I was thinking clearly in my head, translating those thoughts into spoken English slowed me down. I lost words, jumped between ideas, and sometimes went off track.

At one point, the interviewer told me that my answers sounded *robotic*.

That feedback hurt — but it was also honest.

By the end of the session, it was clear that my performance ranked at the bottom among the candidates interviewed that day. Not because I lacked knowledge, but because I couldn’t communicate my thoughts clearly in that moment.

## A Hard but Valuable Realization

This interview forced me to face a truth I had been avoiding:

Knowing something and explaining it clearly are two different skills.

In technical roles, especially senior ones, communication is not optional. It’s how you:
- Share ideas
- Collaborate with teammates
- Explain decisions
- Earn trust

Technical skill may get you shortlisted, but communication decides how far you go.

## Understanding the Root Cause

The problem wasn’t grammar or vocabulary.

It was pressure.

Trying to think, translate, and speak at the same time caused me to rush. I focused on correctness instead of clarity. As a result, my answers lacked structure and flow.

Once I understood that, the experience stopped feeling like a failure and started feeling like a lesson.

## What I’m Doing Differently Now

I’ve started working intentionally on how I communicate, not just what I know:

- Slowing down before answering
- Structuring responses instead of speaking immediately
- Thinking in simple sentences
- Explaining ideas using real experiences, not definitions
- Practicing speaking out loud, not silently

These are skills — and skills can be trained.

## Why This Experience Matters

This interview didn’t question my ability as an engineer.  
It highlighted the next area where I need to grow.

Career growth isn’t only about learning new technologies. Sometimes, it’s about learning how to present the knowledge you already have.

I’m grateful for the feedback, even though it was uncomfortable. It gave me clarity and direction.

## Moving Forward

I’m treating this experience as a turning point, not a setback.

I’ll keep improving — not just as a developer who writes code, but as a professional who can communicate ideas clearly, calmly, and confidently.

Growth often begins where comfort ends.
`,
    publishedAt: "2025-12-18T12:00:00Z",
    author: "S M SUJAN",
    tags: [
      "Career",
      "Interview",
      "Communication",
      "Personal Growth",
      "Software Engineering",
    ],
    readTime: 4,
    featured: true,
  },
];

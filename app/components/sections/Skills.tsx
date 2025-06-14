import { Code, Server, Briefcase, ShoppingCart, FileText } from 'lucide-react';
import { SkillCard } from '../SkillCard';
import { SkillItem } from '../SkillItem';

export const Skills = () => (
  <section
    id="skills"
    className="py-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-xl shadow-lg mt-8 px-6 md:px-10 relative overflow-hidden"
  >
    {/* Background pattern */}
    <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/50 bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-[40rem] h-[40rem] bg-indigo-500/30 dark:bg-indigo-500/10 rounded-full [filter:blur(100px)] opacity-50" />
    </div>

    {/* Content */}
    <div className="relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-indigo-800 dark:text-white mb-10 border-b-2 border-indigo-300 dark:border-indigo-600/30 pb-4">
        My Skills & Expertise
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <SkillCard
          title="Frontend Development"
          icon={
            <Code className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          }
        >
          <>
            <SkillItem label="Primary Frameworks" value="React.js, Next.js" />
            <SkillItem label="Other Frameworks" value="Vue.js, Nuxt.js" />
            <SkillItem
              label="Styling"
              value="Tailwind CSS, NativeWind, ShadCN, Bootstrap"
            />
            <SkillItem label="Mobile" value="React Native, Expo" />
            <SkillItem label="Templating" value="Blade (Laravel), JSX" />
          </>
        </SkillCard>

        <SkillCard
          title="Backend Development"
          icon={
            <Server className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          }
        >
          <>
            <SkillItem
              label="Languages & Runtime"
              value="Node.js, JavaScript, PHP"
            />
            <SkillItem
              label="ORM & DB"
              value="Sequelize, Prisma (learning), PostgreSQL, MySQL, Neon"
            />
            <SkillItem
              label="API & Auth"
              value="GraphQL, REST, Auth.js (OTP & Reset)"
            />
            <SkillItem label="Email Services" value="Resend (Mailer)" />
            <SkillItem
              label="Other Tools"
              value="CRON jobs, Scheduled Functions"
            />
          </>
        </SkillCard>

        <SkillCard
          title="Tooling & Libraries"
          icon={
            <Briefcase className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          }
        >
          <>
            <SkillItem
              label="Build Tools"
              value="Webpack 4/5, Laravel Mix, Vite"
            />
            <SkillItem label="Package Managers" value="npm, yarn, pnpm" />
            <SkillItem label="API Clients" value="Axios, Fetch" />
            <SkillItem label="Testing" value="Jest, React Testing Library" />
            <SkillItem
              label="Preprocessing"
              value="PostCSS, SASS, resolve-url-loader"
            />
            <SkillItem label="Icons" value="Lucide, Feather, Heroicons" />
          </>
        </SkillCard>

        <SkillCard
          title="Shopify App Development"
          icon={<ShoppingCart className="w-8 h-8 text-indigo-600" />}
        >
          <>
            <SkillItem label="Framework" value="Remix (App Template)" />
            <SkillItem
              label="APIs"
              value="Shopify Admin API, GraphQL Storefront API"
            />
            <SkillItem
              label="Extensions"
              value="Theme App Extension (Embedded App)"
            />
            <SkillItem
              label="Backend Stack"
              value="GraphQL, PostgreSQL, Neon, Auth.js"
            />
          </>
        </SkillCard>

        <SkillCard
          title="AI & Automation"
          icon={
            <Server className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          }
        >
          <>
            <SkillItem
              label="Focus Areas"
              value="AI API integration, ML model serving"
            />
            <SkillItem
              label="Tools"
              value="OpenAI APIs, LangChain (learning), Vector DBs (exploring)"
            />
            <SkillItem
              label="Current Work"
              value="Building AI-backed SaaS features"
            />
          </>
        </SkillCard>

        <SkillCard
          title="Project & Team Management"
          icon={<FileText className="w-8 h-8 text-indigo-600" />}
        >
          <>
            <SkillItem
              label="Leadership"
              value="Mentoring junior devs, leading frontend"
            />
            <SkillItem
              label="Planning"
              value="System architecture, design thinking"
            />
            <SkillItem
              label="Communication"
              value="Technical documentation, async workflows"
            />
          </>
        </SkillCard>
      </div>
    </div>
  </section>
);

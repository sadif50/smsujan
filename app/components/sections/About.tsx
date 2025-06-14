import { SectionContainer } from '../styles/SectionContainer';
import { SectionTitle } from '../styles/SectionTitle';

export const About = () => (
  <SectionContainer
    id="about"
    className="bg-gradient-to-br from-indigo-50/90 via-purple-50/90 to-pink-50/90 dark:from-indigo-950/50 dark:via-purple-950/50 dark:to-pink-950/50 backdrop-blur-lg"
  >
    <SectionTitle>About Me</SectionTitle>
    <div className="max-w-4xl mx-auto text-lg text-gray-700 dark:text-gray-300 leading-relaxed tracking-wide">
      <p className="mb-8 text-xl [text-wrap:balance]" itemProp="description">
        I&apos;m a{" "}
        <span className="font-semibold text-indigo-700 dark:text-indigo-400 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-full after:bg-indigo-700/10 dark:after:bg-indigo-400/10">
          Senior Software Engineer
        </span>{" "}
        with years of experience in building performant, scalable web
        applications. I began my journey in{" "}        <span className="font-semibold text-gray-800 dark:text-gray-200">frontend development</span> using{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">React.js</span>,{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">Vue.js</span>, and{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">Next.js</span>, quickly growing into a
        team lead role.
      </p>
      <p className="mb-6">
        With time, I expanded into{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">backend development</span>, gaining
        confidence in <span className="font-semibold text-gray-800 dark:text-gray-200">Node.js</span>,{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">PostgreSQL</span>,{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">Sequelize</span>, and{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">GraphQL</span>.
      </p>
      <p className="mb-6">
        I&apos;m currently focused on{" "}        <span className="font-semibold text-indigo-700 dark:text-indigo-400">
          Shopify Embedded App Development
        </span>{" "}
        using <span className="font-semibold text-gray-800 dark:text-gray-200">Remix</span> and the{" "}
        <span className="font-semibold text-gray-800 dark:text-gray-200">Shopify App Bridge</span>.
      </p>
      <p className="mb-6">
        I&apos;m also exploring{" "}
        <span className="font-semibold text-indigo-700 dark:text-indigo-400">
          AI systems integration
        </span>
        , particularly interested in{" "}
        <span className="font-medium">AI APIs</span> and intelligent features.
      </p>
    </div>
  </SectionContainer>
);

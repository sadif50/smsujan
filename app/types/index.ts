// Common interface for section components
export interface SectionProps {
    className?: string;
}

// Navigation interfaces
export interface NavItemProps {
    href: string;
    label: string;
    isActive?: boolean;
}

// Skill interfaces
export interface SkillItemProps {
    name: string;
    level: number;
    icon?: string;
}

export interface SkillCardProps {
    title: string;
    skills: SkillItemProps[];
}

// Experience interfaces
export interface ExperienceItem {
    title: string;
    company: string;
    duration: string;
    description: string[];
}

// Blog interfaces
export interface BlogPost {
    title: string;
    description: string;
    date: string;
    readTime: string;
    image: string;
    link: string;
}

// AI & Future interfaces
export interface AIProject {
    title: string;
    description: string;
    technologies: string[];
}

// Contact form interfaces
export interface ContactFormData {
    name: string;
    email: string;
    message: string;
}

// SEO interfaces
export interface SEOProps {
    title: string;
    description: string;
    openGraph?: {
        title?: string;
        description?: string;
        images?: Array<{
            url: string;
            width?: number;
            height?: number;
            alt?: string;
        }>;
    };
}

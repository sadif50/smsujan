interface SectionTitleProps {
    children: React.ReactNode;
    isDark?: boolean;
}

export const SectionTitle = ({ children, isDark = false }: SectionTitleProps) => (
    <h2 className={`
        text-4xl 
        font-bold 
        text-center 
        bg-gradient-to-r 
        ${isDark 
            ? 'from-indigo-400 to-purple-400' 
            : 'from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400'
        } 
        bg-clip-text 
        text-transparent 
        mb-16 
        pb-4 
        border-b-2 
        ${isDark 
            ? 'border-indigo-500/20' 
            : 'border-indigo-200/20 dark:border-indigo-500/20'
        }
    `}>
        {children}
    </h2>
);

interface SectionContainerProps {
    children: React.ReactNode;
    id: string;
    className?: string;
}

export const SectionContainer = ({ children, id, className = "" }: SectionContainerProps) => (
    <section
        id={id}
        className={`py-24 rounded-xl shadow-lg mt-8 ${className}`}
    >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {children}
        </div>
    </section>
);

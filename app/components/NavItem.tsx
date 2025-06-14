import { ReactElement } from 'react';

interface NavItemProps {
  icon: ReactElement;
  label: string;
  sectionId: string;
  activeSection: string;
  onClick: (sectionId: string) => void;
  isMobile?: boolean;
}

export const NavItem = ({
  icon,
  label,
  sectionId,
  activeSection,
  onClick,
  isMobile = false,
}: NavItemProps) => {  const baseClasses = `flex items-center justify-center font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors duration-200 relative`;
  const activeClasses = `text-indigo-700 dark:text-indigo-400 font-semibold`;
  const mobileClasses = `flex-col text-lg py-3 w-48 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/50`;

  return (
    <a
      href={`#${sectionId}`}
      onClick={(e) => {
        e.preventDefault();
        onClick(sectionId);
      }}
      className={`${baseClasses} ${isMobile ? mobileClasses : "px-2 py-1"} ${
        activeSection === sectionId ? activeClasses : ""
      }`}
    >
      {icon}
      <span className={`${isMobile ? "mt-2" : "ml-2"}`}>{label}</span>
      {!isMobile && activeSection === sectionId && (
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-0.5 bg-indigo-600 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform origin-center"></span>
      )}
    </a>
  );
};

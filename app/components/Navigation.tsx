import Image from 'next/image';
import { NavItem } from './NavItem';
import {
  Home,
  User,
  Code,
  Briefcase,
  FileText,
  Mail,
  X,
} from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  onSectionClick: (sectionId: string) => void;
}

export const Navigation = ({
  activeSection,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  onSectionClick,
}: NavigationProps) => {
  return (
    <>      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg shadow-lg py-4 px-6 md:px-8 lg:px-12 flex justify-between items-center rounded-b-lg border-b border-gray-100/10 transition-all duration-300 ease-in-out hover:bg-gray-900/90">
        <div className="flex-shrink-0 transition-transform duration-300 hover:scale-[1.02]">
          <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent bg-[length:200%_auto] hover:bg-[center_right_1rem] transition-[background-position] duration-500">
            <Image
              src="/logo.png"
              alt="S M Sujan Logo"
              width={40}
              height={40}
              className="inline-block mr-2 transform hover:rotate-[360deg] transition-transform duration-700"
              priority
            />
            S M SUJAN
          </span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6 lg:space-x-8">
          <NavItem
            icon={<Home className="w-5 h-5" />}
            label="Home"
            sectionId="home"
            activeSection={activeSection}
            onClick={onSectionClick}
          />
          <NavItem
            icon={<User className="w-5 h-5" />}
            label="About"
            sectionId="about"
            activeSection={activeSection}
            onClick={onSectionClick}
          />
          <NavItem
            icon={<Code className="w-5 h-5" />}
            label="Skills"
            sectionId="skills"
            activeSection={activeSection}
            onClick={onSectionClick}
          />
          <NavItem
            icon={<Briefcase className="w-5 h-5" />}
            label="Experience"
            sectionId="experience"
            activeSection={activeSection}
            onClick={onSectionClick}
          />
          <NavItem
            icon={<FileText className="w-5 h-5" />}
            label="Blog"
            sectionId="blog"
            activeSection={activeSection}
            onClick={onSectionClick}
          />
          <NavItem
            icon={<Mail className="w-5 h-5" />}
            label="Contact"
            sectionId="contact"
            activeSection={activeSection}
            onClick={onSectionClick}
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-gray-400 hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 rounded-md transition-colors duration-200"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-900/90 backdrop-blur-lg z-40 flex flex-col items-center justify-center space-y-6 pt-20 pb-10">
          <NavItem
            icon={<Home className="w-6 h-6" />}
            label="Home"
            sectionId="home"
            activeSection={activeSection}
            onClick={onSectionClick}
            isMobile={true}
          />
          <NavItem
            icon={<User className="w-6 h-6" />}
            label="About"
            sectionId="about"
            activeSection={activeSection}
            onClick={onSectionClick}
            isMobile={true}
          />
          <NavItem
            icon={<Code className="w-6 h-6" />}
            label="Skills"
            sectionId="skills"
            activeSection={activeSection}
            onClick={onSectionClick}
            isMobile={true}
          />
          <NavItem
            icon={<Briefcase className="w-6 h-6" />}
            label="Experience"
            sectionId="experience"
            activeSection={activeSection}
            onClick={onSectionClick}
            isMobile={true}
          />
          <NavItem
            icon={<FileText className="w-6 h-6" />}
            label="Blog"
            sectionId="blog"
            activeSection={activeSection}
            onClick={onSectionClick}
            isMobile={true}
          />
          <NavItem
            icon={<Mail className="w-6 h-6" />}
            label="Contact"
            sectionId="contact"
            activeSection={activeSection}
            onClick={onSectionClick}
            isMobile={true}
          />
        </div>
      )}
    </>
  );
};

import { ReactElement } from 'react';

interface SkillCardProps {
  title: string;
  icon: ReactElement;
  children: ReactElement;
}

export const SkillCard = ({ title, icon, children }: SkillCardProps) => (  <div className="group bg-white/10 backdrop-blur-lg rounded-xl p-8 border border-gray-100/10 hover:border-indigo-200/30 shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-[0_8px_30px_rgb(79,70,229,0.1)] transition-all duration-300 transform hover:-translate-y-2 hover:bg-white/20">
    <div className="flex items-start space-x-4 mb-8">
      <div className="p-3 bg-indigo-900/30 rounded-lg group-hover:bg-indigo-900/40 transition-colors">
        <div className="w-8 h-8 text-indigo-400 group-hover:text-indigo-300 transform group-hover:scale-110 transition-all">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 group-hover:from-indigo-300 group-hover:to-purple-300 bg-clip-text text-transparent transition-colors mt-2">
        {title}
      </h3>
    </div>
    <ul className="space-y-4 text-gray-300">{children}</ul>
  </div>
);

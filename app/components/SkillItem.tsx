interface SkillItemProps {
  label: string;
  value: string;
}

export const SkillItem = ({ label, value }: SkillItemProps) => (
  <li className="flex justify-between items-start">    <span className="font-semibold text-gray-800 dark:text-gray-300">{label}:</span>
    <span className="text-right flex-1 ml-4 text-gray-700 dark:text-gray-400">{value}</span>
  </li>
);

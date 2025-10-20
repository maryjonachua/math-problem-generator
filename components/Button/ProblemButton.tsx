import { ComponentType } from "react";

interface ProblemButtonProps {
  type: string;
  icon: ComponentType<{ className?: string }>;
  selected: boolean;
  onClick: () => void;
}
export const ProblemTypeButton: React.FC<ProblemButtonProps> = ({ type, icon: Icon, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-4 px-6 rounded-3xl font-bold text-lg transition-all transform hover:scale-105 border-4 ${
      selected
        ? "bg-gradient-to-r from-blue-400 to-purple-500 border-purple-600 text-white shadow-xl"
        : "bg-gray-100 border-gray-300 text-gray-600 hover:bg-gray-200"
    }`}
  >
    <Icon className="inline-block w-6 h-6 mr-2" />
    {type}
  </button>
);

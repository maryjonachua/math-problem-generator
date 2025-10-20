interface DifficultyButtonProps {
  level: "Easy" | "Medium" | "Hard";
  emoji: string;
  selected: boolean;
  onClick: () => void;
}

export const DifficultyButton: React.FC<DifficultyButtonProps> = ({ level, emoji, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-4 px-6 rounded-3xl font-bold text-lg transition-all transform hover:scale-105 border-4 ${
      selected
        ? level === "Easy"
          ? "bg-green-400 border-green-600 text-white shadow-xl"
          : level === "Medium"
          ? "bg-yellow-400 border-yellow-600 text-gray-800 shadow-xl"
          : "bg-orange-500 border-orange-700 text-white shadow-xl"
        : "bg-gray-100 border-gray-300 text-gray-600 hover:bg-gray-200"
    }`}
  >
    <span className="text-2xl mr-2">{emoji}</span>
    {level}
  </button>
);

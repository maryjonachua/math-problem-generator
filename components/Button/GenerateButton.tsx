interface GenerateButtonProps {
  label: string;
  isGenerating: boolean;
  onClick: () => void;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({ label, isGenerating, onClick }) => (
  <button
    onClick={onClick}
    disabled={isGenerating}
    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-5 px-6 rounded-2xl shadow-2xl transform hover:scale-100 transition-all md:text-xl flex items-center justify-center gap-2"
  >
    {isGenerating ? (
      <>
        <div className="animate-spin rounded-full h-6 w-6 border-4 border-white border-t-transparent"></div>
        Generating...
      </>
    ) : (
      <>{label}</>
    )}
  </button>
);

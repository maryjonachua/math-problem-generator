interface ErrorButtonProps {
  label: string;
  onClick: () => void;
}

export const ErrorButton: React.FC<ErrorButtonProps> = ({ label, onClick }) => (
  <button
    onClick={onClick}
    className="w-full bg-yellow-600 hover:bg-yellow-700  text-white font-bold py-5 px-6 rounded-2xl transition duration-200 ease-in-out transform hover:scale-100 flex items-center justify-center gap-2 md:text-xl"
  >
    {label}
    {/* Something went wrong! - Reset Try Again... */}
  </button>
);

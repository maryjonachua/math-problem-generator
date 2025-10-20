import { CheckCircle } from "lucide-react";

interface SubmitButtonProps {
  label: string;
  isSubmitting: boolean;
  userAnswer: string;
  type?: "submit" | "reset" | "button";
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({ label, isSubmitting, userAnswer, type }) => (
  <button
    type={type}
    disabled={!userAnswer || isSubmitting}
    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold py-5 px-6 rounded-2xl transition duration-200 ease-in-out transform hover:scale-100 flex items-center justify-center gap-2 md:text-xl"
  >
    {isSubmitting ? (
      <>
        <div className="animate-spin rounded-full h-6 w-6 border-4 border-white border-t-transparent"></div>
        Checking...
      </>
    ) : (
      <>
        <CheckCircle className="w-6 h-6" /> {label}
      </>
    )}
  </button>
);

import { CheckCircle, XCircle } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface FeedbackViewProps {
  isCorrect: boolean | null;
  feedback: string;
}

export const FeedbackView: React.FC<FeedbackViewProps> = ({ isCorrect, feedback }) => (
  <div
    className={`rounded-lg shadow-lg p-6 animate-bounce ${
      isCorrect
        ? "bg-gradient-to-br from-green-100 to-emerald-100 border-4 border-green-400"
        : "bg-gradient-to-br from-red-100 to-orange-100 border-4 border-red-400"
    }`}
  >
    <div className="flex items-center gap-3 mb-4">
      {isCorrect ? (
        <>
          <CheckCircle className="w-12 h-12 text-green-600" />
          <h3 className="text-2xl md:text-3xl font-black text-green-700">Correct!</h3>
        </>
      ) : (
        <>
          <XCircle className="w-12 h-12 text-red-600" />
          <h3 className="text-2xl md:text-3xl font-black text-red-700">Not quite right </h3>
        </>
      )}
    </div>
    <div className="md:text-lg text-gray-800 leading-relaxed font-medium bg-white bg-opacity-50 rounded-2xl p-6">
      <ReactMarkdown>{feedback}</ReactMarkdown>
    </div>
  </div>
);

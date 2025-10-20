import { ProblemHistoryItem } from "@/app/page";
import { Check, History, X } from "lucide-react";

interface HistoryViewProps {
  history: ProblemHistoryItem[];
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
    <div className="flex items-center gap-3 py-3 mb-5">
      <History className="w-10 h-10 text-purple-500" />
      <h2 className="text-3xl font-black text-gray-800">Your History</h2>
    </div>
    <div className="space-y-4 max-h-80 overflow-auto">
      {history.length === 0 && <div className="text-gray-600 text-center h-80 flex items-center justify-center">No history yet.</div>}
      {history.map((h, idx) => (
        <div key={idx} className={`${h.is_correct ? " border-green-400 bg-green-100" : " border-red-400 bg-red-100"}  border-4  rounded-md  p-5`}>
          <div className="text-2xl font-black">
            {h.is_correct ? (
              <div className="inline-flex items-center gap-1  text-green-700  ">
                <Check className="w-10 h-10" />
                Correct
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 text-red-700 ">
                <X className="w-10 h-10" />
                Wrong
              </div>
            )}
          </div>

          <div className="">
            <div className="font-bold text-gray-800 text-xl rounded-md mb-2 p-5">{h.problem_text}</div>
            <div className=" text-green-700 font-bold ml-2">
              <span className="font-bold text-lg ">Correct Answer:</span> {h.final_answer ? Number(h.final_answer).toLocaleString() : "—"}
            </div>
            <div className="text-gray-700 ml-2">
              Your Answer: <span className="font-semibold">{h.user_answer ? Number(h.user_answer).toLocaleString() : "—"}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

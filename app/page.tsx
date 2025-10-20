"use client";

import { useCallback, useEffect, useState } from "react";
import { calculateScore, Difficulty } from "../utils/calculateScore";
import Image from "next/image";
import { Brain, Divide, Minus, Plus, Star, X } from "lucide-react";

// Button components
import { DifficultyButton } from "@/components/Button/DifficultyButton";
import { ProblemTypeButton } from "@/components/Button/ProblemButton";
import { ErrorButton } from "@/components/Button/ErrorButton";
import { GenerateButton } from "@/components/Button/GenerateButton";
// Views
import { HistoryView } from "@/components/HistoryView";
import { SubmitButton } from "@/components/Button/SubmitButton";
import { FeedbackView } from "@/components/FeedbackView";

interface MathProblem {
  problem_text: string;
  final_answer: number;
}
export interface ProblemHistoryItem {
  problem_text: string;
  final_answer: number;
  session_id: string | null;
  timestamp: number;
  difficulty?: string;
  problem_type?: string;
  user_answer?: string | null;
  is_correct?: boolean | null;
  feedback?: string | null;
}

export default function Home() {
  const [problem, setProblem] = useState<MathProblem | null>(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [problemType, setProblemType] = useState("Addition");

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [score, setScore] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const [history, setHistory] = useState<ProblemHistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedScore = localStorage.getItem("score");
    if (savedScore) {
      setScore(Number(savedScore));
    }

    // load history
    const savedHistory = localStorage.getItem("history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (err) {
        console.warn("Failed to parse history from localStorage", err);
      }
    }
  }, []);

  const generateProblem = useCallback(async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const res = await fetch("/api/math-problem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ difficulty, problem_type: problemType }),
      });

      const { data } = await res.json();
      setProblem(data);
      console.log(data.session_id);

      setSessionId(data.session_id);
      setFeedback("");
      setUserAnswer("");
    } catch (err: any) {
      setError(err?.message ?? "Failed to generate problem.");
    } finally {
      setIsGenerating(false);
    }
  }, [difficulty, problemType]);

  const submitAnswer = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      setError(null);
      try {
        const is_correct = Number(userAnswer) === Number(problem?.final_answer);
        setIsCorrect(is_correct);

        const res = await fetch("/api/math-problem/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            session_id: sessionId,
            problem_text: problem?.problem_text,
            user_answer: userAnswer,
            correct_answer: problem?.final_answer,
            is_correct,
          }),
        });

        const { responseData } = await res.json();
        setFeedback(responseData.feedback);

        const entry: ProblemHistoryItem = {
          problem_text: problem?.problem_text ?? "",
          final_answer: problem?.final_answer ?? 0,
          session_id: sessionId ?? null,
          timestamp: Date.now(),
          difficulty,
          problem_type: problemType,
          user_answer: userAnswer,
          is_correct,
          feedback: responseData.feedback ?? null,
        };

        setHistory((prev) => {
          const updated = [entry, ...prev];
          localStorage.setItem("history", JSON.stringify(updated));
          return updated;
        });

        // Update score
        const newScore = calculateScore(difficulty as Difficulty, is_correct);
        setScore((prev) => {
          const updated = prev + newScore;
          localStorage.setItem("score", String(updated));
          return updated;
        });
      } catch (err: any) {
        console.error(err);
        setError(err?.message ?? "Failed to submit answer.");
      } finally {
        setIsSubmitting(false);
        setShowHistory(false);
      }
    },
    [userAnswer, problem, sessionId, difficulty, problemType]
  );

  const reset = useCallback(() => {
    setScore(0);
    localStorage.removeItem("score");
    setProblem(null);
    setFeedback("");
    setUserAnswer("");
    setIsCorrect(null);

    setSessionId(null);
    setDifficulty("Easy");
    setProblemType("Addition");
    setError(null);
    setShowHistory(false);

    setHistory([]);
    localStorage.removeItem("history");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 p-4 py-10 md:p-8">
      <h1 className="text-5xl font-extrabold text-center text-white ">Math Problem Generator</h1>

      <p className="text-center text-white font-semibold mt-2 italic ">Solve problems and become a Math Champion! 🚀</p>

      <main className="container mx-auto px-4 py-10 max-w-6xl ">
        <div className={`flex gap-4 ${problem ? "flex-col md:flex-row " : "flex-col "}`}>
          {/* left content */}
          <div className={`${problem ? "md:max-w-[500px]" : ""}`}>
            <div className="w-full flex flex-col items-center justify-center bg-gradient-to-br from-yellow-100 to-orange-100  rounded-xl shadow-lg p-8 gap-3 mb-5">
              <div className="flex items-center gap-2 py-3 animate-bounce ">
                <Image src="/trophy.svg" alt="Trophy logo" width={100} height={100} className="drop-shadow-lg " />

                <span className="text-yellow-800 font-bold text-6xl drop-shadow-lg">{score}</span>
              </div>

              <div className="text-center mb-4">
                <p className=" font-bold text-lg text-yellow-800">Your Score</p>
                <div className="flex justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`${i < Math.min(5, Math.floor(score / 10)) ? "text-yellow-600 fill-yellow-600" : "text-yellow-500"}`}
                      size={40}
                    />
                  ))}
                </div>
              </div>

              {problem && (
                <>
                  <button
                    onClick={reset}
                    className="w-full transition duration-200 ease-in-out transform hover:scale-105 bg-red-500 hover:bg-red-600 text-white font-bold py-5 px-6 md:text-xl rounded-2xl shadow-lg"
                  >
                    Reset
                  </button>

                  {/* Show History */}
                  <button
                    // disabled={feedback.length !== 0}
                    onClick={() => setShowHistory((s) => !s)}
                    className="w-full transition duration-200 ease-in-out transform hover:scale-105 bg-blue-500 hover:bg-blue-600 text-white font-bold py-5 px-6 md:text-xl rounded-2xl shadow-lg disabled:opacity-50"
                  >
                    {showHistory ? "Hide History" : "View History"}
                  </button>
                </>
              )}
            </div>

            {!problem && (
              <div className="bg-white rounded-xl shadow-lg p-8 mb-6 ">
                <div className="text-center mb-8">
                  <Brain className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                  <h2 className="text-2xl md:text-4xl font-black text-gray-800 mb-2">Choose Your Challenge!</h2>
                  <p className="text-gray-600 text-lg">Pick your level and let&apos;s go!</p>
                </div>
                <div className="text-center font-bold py-4">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl">🎯</span>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-800">Difficulty Level</h3>
                    </div>
                    {/* Difficulty buttons */}
                    <div className="flex md:flex-row flex-col gap-3">
                      <DifficultyButton level="Easy" emoji="😊" selected={difficulty === "Easy"} onClick={() => setDifficulty("Easy")} />
                      <DifficultyButton level="Medium" emoji="😎" selected={difficulty === "Medium"} onClick={() => setDifficulty("Medium")} />
                      <DifficultyButton level="Hard" emoji="🔥" selected={difficulty === "Hard"} onClick={() => setDifficulty("Hard")} />
                    </div>
                  </div>

                  <div className="mb-4 mt-10">
                    <div className="flex items-center gap-2 mb-4 ">
                      <span className="text-2xl">📚</span>
                      <h3 className="text-xl md:text-2xl  font-bold text-gray-800">Problem Type</h3>
                    </div>
                    <div className="flex flex-col md:grid md:grid-cols-2 gap-3">
                      <ProblemTypeButton
                        type="Addition"
                        icon={Plus}
                        selected={problemType === "Addition"}
                        onClick={() => setProblemType("Addition")}
                      />
                      <ProblemTypeButton
                        type="Subtraction"
                        icon={Minus}
                        selected={problemType === "Subtraction"}
                        onClick={() => setProblemType("Subtraction")}
                      />
                      <ProblemTypeButton
                        type="Multiplication"
                        icon={X}
                        selected={problemType === "Multiplication"}
                        onClick={() => setProblemType("Multiplication")}
                      />
                      <ProblemTypeButton
                        type="Division"
                        icon={Divide}
                        selected={problemType === "Division"}
                        onClick={() => setProblemType("Division")}
                      />
                    </div>
                  </div>
                </div>

                {error ? (
                  <ErrorButton label="Something went wrong! - Reset Try Again..." onClick={reset} />
                ) : (
                  <GenerateButton label="Generate Problem" isGenerating={isGenerating} onClick={generateProblem} />
                )}
              </div>
            )}
          </div>
          {/* right content */}
          <div className="flex-1 max-w-5xl">
            {/* Problem section */}
            {problem && (
              <>
                {showHistory ? (
                  <HistoryView history={history} />
                ) : (
                  // Problem Container
                  <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                    <div className="flex md:flex-row flex-col items-center gap-3 mb-6 justify-between">
                      <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-r from-blue-400 to-purple-500 p-3 rounded-2xl">
                          <Brain className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-gray-800">Your Challenge:</h2>
                      </div>
                      {/* Difficulty and Problem Type */}
                      <div>
                        <div className="flex items-center justify-end gap-3">
                          <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-bold text-sm">{difficulty} Mode</span>
                          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold text-sm">{problemType}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-4 border-yellow-300 rounded-2xl p-6 mb-6">
                      <p className="md:text-xl text-gray-800 leading-relaxed font-semibold">{problem.problem_text}</p>
                    </div>

                    {!feedback ? (
                      // Show form only if no feedback yet
                      <form onSubmit={submitAnswer} className="space-y-4">
                        <div>
                          <label htmlFor="answer" className="block text-lg font-bold text-gray-700 mb-3">
                            ✏️ Your Answer:
                          </label>
                          <input
                            type="number"
                            id="answer"
                            value={userAnswer}
                            onChange={(e) => setUserAnswer(e.target.value)}
                            className="w-full border-4 border-blue-300 p-4 rounded-2xl md:text-2xl font-bold focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-200"
                            placeholder="Enter your answer here..."
                            required
                          />
                        </div>

                        {error ? (
                          <ErrorButton label="Something went wrong! - Reset Try Again..." onClick={reset} />
                        ) : (
                          <SubmitButton type="submit" label="Submit Answer" isSubmitting={isSubmitting} userAnswer={userAnswer} />
                        )}
                      </form>
                    ) : (
                      <>
                        {error ? (
                          <ErrorButton label="Something went wrong! - Reset Try Again..." onClick={reset} />
                        ) : (
                          <GenerateButton label="Next Problem" isGenerating={isGenerating} onClick={generateProblem} />
                        )}
                      </>
                    )}
                  </div>
                )}
              </>
            )}
            {feedback && !showHistory && <FeedbackView isCorrect={isCorrect} feedback={feedback} />}
          </div>
        </div>
      </main>
    </div>
  );
}

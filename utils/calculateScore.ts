export type Difficulty = "Easy" | "Medium" | "Hard";

export function calculateScore(difficulty: Difficulty, isCorrect: boolean): number {
  const baseScores: Record<Difficulty, number> = {
    Easy: 5,
    Medium: 10,
    Hard: 15,
  };

  return isCorrect ? baseScores[difficulty] : 0;
}

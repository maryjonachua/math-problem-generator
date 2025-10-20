import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";
import model from "../../../lib/gemini";

export async function POST(req: Request, res: Response) {
  const { difficulty, problem_type } = await req.json();
  const prompt = `
  Generate one ${difficulty} ${problem_type} math word problems suitable for Primary 5 students.
  Respond strictly in JSON format like:
  {
    "problem_text": ,
    "final_answer": 
  }
  `;

  try {
    const result = await model.generateContent([prompt]);
    const problem = result.response.text();

    const data = problem.replace(/```json|```/g, "").trim();

    const parsed = JSON.parse(data);
    console.log(parsed);

    const { data: session, error: dbError } = await supabase
      .from("math_problem_sessions")
      .insert([
        {
          problem_text: parsed.problem_text,
          correct_answer: parsed.final_answer,
          difficulty,
          problem_type,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("Supabase insert error:", dbError.message, dbError.details);
      return NextResponse.json({ success: false, error: dbError.message }, { status: 500 });
    }

    const responseData = {
      ...parsed,
      session_id: session?.id,
    };

    return NextResponse.json({ success: true, data: responseData }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}

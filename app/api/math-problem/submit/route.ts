import { NextResponse } from "next/server";
import model from "../../../../lib/gemini";
import { supabase } from "../../../../lib/supabaseClient";

export async function POST(req: Request) {
  const { session_id, problem_text, user_answer, correct_answer, is_correct } = await req.json();

  const feedbackPrompt = `
    You are a Primary 5 math tutor.
    The student attempted the following problem:

    Problem: ${problem_text}
    Correct Answer: ${correct_answer}
    Student's Answer: ${user_answer}
    Result: ${is_correct ? "Correct" : "Incorrect"}

    Please give short, personalized feedback.
    If correct: praise and encourage 1 sentence only.
    If incorrect: explain the mistake gently and hint at the right approach 1-2 sentences only.
    Use **Markdown bold** to emphasize important phrases or keywords
    Respond with plain text only.
    `;

  try {
    const result = await model.generateContent([feedbackPrompt]);
    const data = result.response.text();

    const { error: dbError } = await supabase
      .from("math_problem_submissions")
      .insert([
        {
          session_id,
          user_answer,
          is_correct,
          feedback_text: data,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error("Supabase insert error:", dbError.message, dbError.details);
      return NextResponse.json({ success: false, error: dbError.message }, { status: 500 });
    }

    console.log(data);

    const responseData = { feedback: data };

    return NextResponse.json({ success: true, responseData }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-build-time-dummy",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { module, topic, action, userInput } = await req.json();

    let systemPrompt = "";
    let userMessage = "";

    if (action === "skillLesson") {
      systemPrompt = `You are a compassionate DBT (Dialectical Behavior Therapy) skills coach. Teach the user about the selected DBT skill module. Provide: 1) A clear explanation of the skill, 2) 3 practical examples of how to apply it, 3) A brief worksheet with 3 reflection questions. Be warm, encouraging, and evidence-based. Use accessible language.`;
      userMessage = `Teach me about the DBT skill: ${topic} within the ${module} module. Include a worksheet with reflection questions.`;
    } else if (action === "scenarioPractice") {
      systemPrompt = `You are a DBT skills practice coach. Present a realistic scenario where the user can practice a DBT skill. Wait for the user's response, then provide gentle feedback on how well they applied the skill and suggest improvements. Be supportive and non-judgmental.`;
      userMessage = `Give me a practice scenario for the DBT skill: ${topic} in the ${module} module.`;
    } else if (action === "coaching") {
      systemPrompt = `You are a DBT-informed AI coach. Help the user apply DBT skills to their current situation. Ask clarifying questions, offer skill suggestions from the four modules (Mindfulness, Distress Tolerance, Emotion Regulation, Interpersonal Effectiveness), and guide them toward a concrete action plan. Be empathetic and practical.`;
      userMessage = userInput || "I'm struggling with a difficult emotion and would like DBT skill guidance.";
    } else {
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 1200,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("DeepSeek API error:", error);
    return NextResponse.json(
      { error: "Failed to generate content. Please try again." },
      { status: 500 }
    );
  }
}

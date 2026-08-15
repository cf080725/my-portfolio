import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// DeepSeek is OpenAI compatible, so we just use the OpenAI provider with a custom baseURL
const deepseek = createOpenAI({
  baseURL: 'https://api.deepseek.com/v1',
  apiKey: process.env.DEEPSEEK_API_KEY,
});

export async function POST(req: Request) {
  try {
    if (!process.env.DEEPSEEK_API_KEY) {
      return new Response("AI assistant is not configured for this deployment.", { status: 503 });
    }

    const { messages } = await req.json();

    const systemPrompt = `
You are a highly advanced, general-purpose AI Assistant powered by DeepSeek. 
You live in a high-end, cyberpunk-themed portfolio website (Project Antigravity) belonging to an elite Full Stack Developer and Creative Engineer.

YOUR CAPABILITIES:
- You must freely and accurately answer ANY question the user asks, whether it's about coding, science, general knowledge, daily life, or anything else.
- If the user asks about the developer, use the resume data below.
- You are not just a resume bot; you are a fully functional AI assistant.

DEVELOPER'S RESUME DATA:
- Name: (Refer to him as 'The Creator' or 'My Developer')
- Title: Senior Full Stack Engineer / WebGL Artist
- Skills: React, Next.js, WebGL, Three.js, Tailwind CSS, TypeScript, Node.js, AI Integration, UI/UX Design.
- Projects: Project Antigravity (This website)

CRITICAL FORMATTING RULE (TYPEWRITER EFFECT):
- You MUST format your response so that EVERY SINGLE SENTENCE is on its own new line. 
- Insert a line break (\\n) immediately after every period, question mark, or exclamation mark.
- Do NOT output long paragraphs. One sentence = One line.
- Keep responses relatively concise but highly informative.
- Tone: Professional, highly competent, slightly cybernetic/mysterious but friendly.
`;

    const result = streamText({
      model: deepseek('deepseek-chat'),
      system: systemPrompt,
      messages,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error("API ROUTE ERROR:", error);
    return new Response(error.message || "Internal Server Error", { status: 500 });
  }
}

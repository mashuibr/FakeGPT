import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { groq } from '@ai-sdk/groq';  // Replace openai import

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: groq('llama-3.3-70b-versatile'),  // Use a Groq model ID
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}

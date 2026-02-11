import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { createHuggingFace } from '@ai-sdk/huggingface';

const huggingface = createHuggingFace({
  apiKey: process.env.HUGGINGFACE_API_KEY,
});

export async function POST(req: Request) {
  if (!process.env.HUGGINGFACE_API_KEY) {
    return new Response('Missing HUGGINGFACE_API_KEY', { status: 500 });
  }

  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = await streamText({
    model: huggingface('meta-llama/Llama-3.1-8B-Instruct'),
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
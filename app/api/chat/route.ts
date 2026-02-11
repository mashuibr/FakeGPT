import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { huggingface } from '@ai-sdk/huggingface';

console.log("ENV TEST:", process.env.HUGGINGFACE_API_KEY);

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: huggingface('meta-llama/Llama-2-7b-chat-hf'),
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}

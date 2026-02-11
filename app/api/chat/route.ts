import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { huggingface } from '@ai-sdk/huggingface';

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: huggingface('meta-llama/meta-llama/Llama-2-7b-hf-3.3-70B-Instruct'),
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}

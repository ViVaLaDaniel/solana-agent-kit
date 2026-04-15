import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { SolanaAgentKit, createSolanaTools } from "solana-agent-kit";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const solanaKit = new SolanaAgentKit(
    process.env.SOLANA_PRIVATE_KEY!,
    process.env.RPC_URL!,
    process.env.OPENAI_API_KEY!
  );

  // You can import specific plugins here
  const actions: any[] = []; // In a real app, populate this with kit.getActions()

  const tools = createSolanaTools(solanaKit, actions);

  const result = streamText({
    model: openai("gpt-4o"),
    messages,
    tools,
    maxSteps: 5, // Important for multi-step blockchain actions
  });

  return result.toDataStreamResponse();
}

import { type CoreTool, tool } from "ai";
import type { SolanaAgentKit } from "../agent";
import type { Action } from "../types/action";
import { executeAction } from "../utils/actionExecutor";

/**
 * Formats an action name to be a valid tool name for LLMs.
 * Tool names must be alphanumeric and can contain underscores or hyphens.
 */
function formatToolName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9_-]/g, "_");
}

/**
 * Creates a collection of Vercel AI SDK tools from a list of actions.
 * 
 * This integration allows SolanaAgentKit actions to be used directly with
 * the Vercel AI SDK (ai package) for tool calling.
 * 
 * @param solanaAgentKit - The SolanaAgentKit instance
 * @param actions - The list of actions to convert into tools
 * @returns A record of CoreTool objects keyed by formatted tool names
 */
export function createSolanaTools(
  solanaAgentKit: SolanaAgentKit,
  actions: Action[],
): Record<string, CoreTool> {
  const tools: Record<string, CoreTool> = {};

  // Vercel AI SDK usually supports a large number of tools, but we'll stick to a reasonable limit.
  const MAX_TOOLS = 128;

  if (actions.length > MAX_TOOLS) {
    console.warn(
      `Too many actions provided. Only a maximum of ${MAX_TOOLS} actions allowed. You provided ${actions.length}, the last ${actions.length - MAX_TOOLS} will be ignored.`,
    );
  }

  for (const action of actions.slice(0, MAX_TOOLS)) {
    const toolName = formatToolName(action.name);
    
    tools[toolName] = tool({
      description: `
      Action: ${action.name}
      Description: ${action.description}

      Usage Examples:
      ${action.examples.map(
        (group) => group.map(example => `
        - Input: ${JSON.stringify(example.input)}
          Output: ${JSON.stringify(example.output)}
          Explanation: ${example.explanation}
        `).join('')
      ).join('')}
      `.trim().slice(0, 1024),
      parameters: action.schema,
      execute: async (params: Record<string, unknown>) =>
        await executeAction(action, solanaAgentKit, params),
    });
  }

  return tools;
}

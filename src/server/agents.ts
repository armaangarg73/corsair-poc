import { OpenAIAgentsProvider } from "@corsair-dev/mcp";
import { Agent, run, tool } from "@openai/agents";
import { corsair } from "./corsair.ts";

async function main() {
  const provider = new OpenAIAgentsProvider();
  const tools = provider.build({ corsair, tool });

  const agent = new Agent({
    name: "github-agent",
    model: "gpt-4o-mini",
    instructions: `
      You have access to Corsair tools.

      First call list_operations.
      Find the GitHub repository APIs.
      Then list all repositories available to the authenticated user.
      Return only repository names and URLs.
    `,
    tools,
  });

  const result = await run(agent, "List all my GitHub repositories.");

  console.log(result.finalOutput);
}

main().catch(console.error);

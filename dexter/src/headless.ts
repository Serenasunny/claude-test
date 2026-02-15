#!/usr/bin/env bun
/**
 * Headless runner for Dexter - runs a query without the interactive UI.
 * Usage: bun run src/headless.ts "Analyze AAPL revenue growth"
 */
import { config } from 'dotenv';
config({ quiet: true });

import { Agent } from './agent/agent.js';

const query = process.argv[2];
if (!query) {
  console.error('Usage: bun run src/headless.ts "your query here"');
  process.exit(1);
}

console.log(`\n[Dexter] Query: ${query}\n`);

const agent = Agent.create({ model: 'gpt-5.2', maxIterations: 10 });

for await (const event of agent.run(query)) {
  switch (event.type) {
    case 'thinking':
      console.log(`[Thinking] ${event.message}\n`);
      break;
    case 'tool_start':
      console.log(`[Tool] ${event.tool}(${JSON.stringify(event.args)})`);
      break;
    case 'tool_end':
      console.log(`[Tool Done] ${event.tool} (${event.duration}ms)\n`);
      break;
    case 'tool_error':
      console.log(`[Tool Error] ${event.tool}: ${event.error}\n`);
      break;
    case 'tool_progress':
      console.log(`[Progress] ${event.tool}: ${event.message}`);
      break;
    case 'tool_limit':
      console.log(`[Warning] ${event.tool}: ${event.warning}`);
      break;
    case 'answer_start':
      console.log('\n========== Final Answer ==========\n');
      break;
    case 'done':
      console.log(event.answer);
      console.log(`\n==================================`);
      console.log(`Iterations: ${event.iterations} | Time: ${(event.totalTime / 1000).toFixed(1)}s`);
      if (event.tokenUsage) {
        console.log(`Tokens: ${event.tokenUsage.totalTokens} (in: ${event.tokenUsage.inputTokens}, out: ${event.tokenUsage.outputTokens})`);
      }
      break;
    case 'context_cleared':
      console.log(`[Context] Cleared ${event.clearedCount} old results, kept ${event.keptCount}\n`);
      break;
  }
}

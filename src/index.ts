import { Mastra } from '@mastra/core/mastra';
import { Agent } from '@mastra/core/agent';
import { openai } from '@ai-sdk/openai';

// Create a simple agent with OpenAI
const simpleAgent = new Agent({
  name: 'Simple Assistant',
  instructions: 'You are a helpful AI assistant. Respond to user queries in a friendly and concise manner.',
  model: openai('gpt-4o-mini'),
});

// Initialize Mastra
export const mastra = new Mastra({
  agents: { simpleAgent }
});

// Simple demo function to call the LLM
async function demoLLMCall() {
  console.log('🤖 Mastra Basic Agent initialized!');
  console.log('Making a simple LLM call...\n');

  try {
    const response = await simpleAgent.generate('What is Mastra and why is it useful?');

    console.log('📝 Response from LLM:');
    console.log('-'.repeat(50));
    console.log(response.text);
    console.log('-'.repeat(50));
  } catch (error) {
    console.error('❌ Error calling LLM:', error);
  }
}

// Run the demo
demoLLMCall();

import { Mastra } from '@mastra/core/mastra';
import { Agent } from '@mastra/core/agent';
import { openai } from '@ai-sdk/openai';
import http from 'http';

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

const PORT = process.env.PORT || 3000;
const TIMEOUT_MINUTES = 5;

// Create HTTP server
const server = http.createServer(async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Health check endpoint
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', agent: 'running' }));
    return;
  }

  // Chat endpoint
  if (req.method === 'POST' && req.url === '/chat') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const { message } = JSON.parse(body);

        if (!message) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Message is required' }));
          return;
        }

        console.log(`📨 Received message: ${message}`);

        // Call the agent
        const response = await simpleAgent.generate(message);

        console.log(`📝 Agent response: ${response.text}\n`);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          response: response.text,
          timestamp: new Date().toISOString()
        }));
      } catch (error) {
        console.error('❌ Error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          error: 'Failed to process message',
          details: error instanceof Error ? error.message : 'Unknown error'
        }));
      }
    });
    return;
  }

  // Default response for unknown routes
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    error: 'Not found',
    endpoints: {
      health: 'GET /health',
      chat: 'POST /chat (body: { "message": "your message" })'
    }
  }));
});

// Start server
server.listen(PORT, () => {
  console.log('🤖 Mastra Basic Agent Server Started!');
  console.log(`📡 Server running at http://localhost:${PORT}`);
  console.log(`⏱️  Will auto-shutdown in ${TIMEOUT_MINUTES} minutes\n`);
  console.log('Available endpoints:');
  console.log(`  GET  /health - Check server status`);
  console.log(`  POST /chat   - Send message to agent`);
  console.log('\nExample curl command:');
  console.log(`  curl -X POST http://localhost:${PORT}/chat \\`);
  console.log(`    -H "Content-Type: application/json" \\`);
  console.log(`    -d '{"message":"What is machine learning?"}'`);
  console.log();
});

// Auto-shutdown after specified time
setTimeout(() => {
  console.log(`\n⏰ ${TIMEOUT_MINUTES} minutes elapsed. Shutting down server...`);
  server.close(() => {
    console.log('✅ Server shut down successfully');
    process.exit(0);
  });
}, TIMEOUT_MINUTES * 60 * 1000);

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n⚠️  Received SIGINT. Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

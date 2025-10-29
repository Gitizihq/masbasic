# masBasic

A basic Mastra project demonstrating a simple LLM call.

## Features

- **Simple Setup**: Minimal configuration with OpenAI
- **Basic Agent**: Single agent that makes LLM calls
- **TypeScript**: Full TypeScript support

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Edit the `.env` file and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   Get your OpenAI API key from: https://platform.openai.com/api-keys

3. **Run the project:**
   ```bash
   npm run dev
   ```

   This will initialize the agent and make a simple demo LLM call.

## Available Scripts

- `npm run dev` - Run the development server
- `npm run build` - Build the TypeScript project
- `npm start` - Run the built project

## Project Structure

```
masBasic/
├── src/
│   └── mastra/
│       └── index.ts           # Main agent and demo LLM call
├── .env                       # Environment variables (not in git)
├── .gitignore                 # Git ignore file
├── .npmrc                     # NPM configuration
├── package.json               # Project dependencies
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

## Agent Configuration

The agent is configured with:
- **Model**: GPT-4o-mini via OpenAI
- **Instructions**: Helpful AI assistant
- **Tools**: None (basic setup)

You can modify the agent configuration in `src/mastra/index.ts`.

## Usage

The demo function in `src/mastra/index.ts` shows how to:
1. Create a simple Mastra agent
2. Make a generate call to the LLM
3. Display the response

You can modify the `demoLLMCall()` function to test different prompts or extend it with your own logic.

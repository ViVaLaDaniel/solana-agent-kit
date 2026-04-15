# Solana Agent Chat with Vercel AI SDK

This example shows how to build a real-time chat interface that can execute Solana blockchain actions using the Vercel AI SDK and Solana Agent Kit.

## Implementation Details

The core of the integration is in the `route.ts` file, where we:
1. Initialize `SolanaAgentKit`.
2. Convert kit actions into Vercel AI SDK tools using `createSolanaTools`.
3. Use `streamText` to handle the conversation and automatic tool calling.

## Setup

1. Copy `.env.example` to `.env` and fill in:
   - `SOLANA_PRIVATE_KEY`
   - `RPC_URL`
   - `OPENAI_API_KEY`

2. Run the example:
```bash
npm install
npm run dev
```

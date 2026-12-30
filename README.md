# Teman Spiritual

Prototype streaming chat app in Indonesian built with Next.js 16, React 19, and the Vercel AI SDK (`ai` v6) using Gemini (`gemini-3.1-flash-lite`).

It provides an Indonesian-language conversational interface styled with Tailwind CSS v4 and shadcn/ui components, using an Islamic perspective and tone configured in the API route.

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Vercel AI SDK (`ai`, `@ai-sdk/google`, `@ai-sdk/react`)
- Tailwind CSS v4, shadcn/ui, Lucide Icons

## Current status

This is an early prototype:

- `src/app/api/chat/route.ts` runs a single-step `ToolLoopAgent` (`maxSteps: 1`, `tools: {}`) backed by `@ai-sdk/google`.
- `src/app/page.tsx` handles streaming chat and includes UI rendering for a `getQuranVerse` tool invocation card (not yet wired to a backend tool).
- `@supabase/ssr`, `@supabase/supabase-js`, and `@ai-sdk/openai` are installed in `package.json` but not yet connected in the route.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set your Gemini API key in `.env.local`:

   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_key_here
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000`.

## Scripts

- `npm run dev`: start Next.js development server
- `npm run build`: build for production
- `npm run start`: run the production build
- `npm run lint`: run ESLint

# Quran Empathetic Companion - Technical Specification

## Core Identity
A web-based chatbot built with an empathetic "Ustaz/Quranic" persona. It acts as a good listener and counselor, pulling direct verses from the Quran for spiritual guidance, and remembering the user's emotional journey over time.

## Technology Stack
- **Frontend Framework**: Next.js (App Router, React)
- **Styling**: Tailwind CSS v4, Shadcn UI (Dark Theme: Deep greens and golds)
- **AI/LLM**: Copilot API / GitHub Models API (via Vercel AI SDK `@ai-sdk/openai` configured to Microsoft's/GitHub's endpoint)
- **Data Source**: External Quran API (e.g. Alquran.cloud / Quran.com API) for 100% accurate verse retrieval.
- **Backend/Auth**: Supabase (PostgreSQL for long-term memory, Supabase Auth for user accounts)

## Key Features

1. **Authentication (Supabase)**
   - Users create accounts/login to ensure privacy.
   - Sessions are saved in the PostgreSQL database.

2. **Long-Term Memory**
   - The application stores the user's chat history.
   - The AI SDK is fed the recent conversation context to remember user's names, struggles, and past advice.

3. **Empathetic AI Persona (Gemini)**
   - **System Prompt**: Directed to be empathetic, comforting, and a good listener. Speaks calmly.
   - Multilingual support (primarily Indonesian and English).
   - Will incorporate Arabic script and translations when citing verses.

4. **Accurate Quran Retrieval**
   - **Anti-Hallucination**: Instead of relying purely on Gemini's training data for verses, the backend will query an external API to fetch exact Arabic verses + translations when the user asks a specific question requiring scriptural backing, feeding this context to Gemini.

## Next Development Steps
1. Configure Supabase project keys in `.env.local`.
2. Set up Next.js `app/api/chat/route.ts` using the Vercel AI SDK with Gemini.
3. Build the main Chat Interface using Shadcn UI (Cards, ScrollArea, Avatars).
4. Implement the Quran API retrieval tool inside the Gemini function calling/tools.

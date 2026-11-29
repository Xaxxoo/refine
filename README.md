# InWords

AI-powered dating app that matches people based on personality, interests, and conversational compatibility.

## Tech Stack

- **Backend:** NestJS, TypeORM, PostgreSQL, pgvector
- **Frontend:** Next.js (PWA), Tailwind CSS, shadcn/ui
- **AI:** Ollama / OpenAI embeddings for personality matching
- **Infra:** Docker, Railway

## Getting Started

```bash
# Install dependencies
npm install

# Start the backend
npm run dev --workspace=apps/api

# Start the frontend
npm run dev --workspace=apps/web
```

## Environment Variables

Create a `.env` file in `apps/api` with the following:

```
DATABASE_URL=postgresql://user:password@localhost:5432/inwords
JWT_SECRET=your-secret-key
OLLAMA_URL=http://localhost:11434
S3_BUCKET=your-bucket
S3_REGION=your-region
RESEND_API_KEY=your-resend-key
FRONTEND_URL=http://localhost:3000
```

## Project Structure

```
apps/
  api/      # NestJS backend
  web/      # Next.js PWA frontend
design/     # UI design assets and moodboards
```

## License

MIT


# Sashank Sekhar Pandey — Personal Portfolio

A dark-themed personal developer portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**, featuring live **GitHub REST API** and **LeetCode GraphQL** integrations.

## Features

- **Responsive Dark Architecture**: Engineered with deep charcoal surfaces, subtle indigo/sky accents, custom technical illustrations for flagship projects, and `prefers-reduced-motion` support.
- **Live Engineering Telemetry**:
  - **LeetCode Integration** (`/api/leetcode.js` serverless proxy on Vercel + Vite dev middleware) displaying live solved counts, Easy/Medium/Hard distribution, coding streak, language breakdown, and earned badges with graceful fallback.
  - **GitHub Integration** using the unauthenticated public GitHub REST API (`https://api.github.com/users/sashankpandey9`) with loading, error/rate-limit, and language distribution states.
- **Verified Assets**: Serves `Sashank_Sekhar_Pandey_Resume.pdf` and `Oracle_Java_Foundations_Certificate.pdf` directly from `public/`.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Motion & Icons**: Framer Motion, Lucide React
- **Serverless Proxy**: Vercel Node Function (`api/leetcode.js`)

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server (includes live /api/leetcode dev proxy)
npm run dev
```

## Type Check & Production Build

```bash
# Type-check TypeScript
npm run lint

# Build production bundle into dist/
npm run build

# Preview production bundle locally
npm run preview
```

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the default Vite framework preset (`Build Command: npm run build`, `Output Directory: dist`).
4. `vercel.json` automatically routes `/api/*` to the serverless LeetCode proxy and falls back other paths to `index.html`.
5. **Environment Variables**: None required — both GitHub public REST API and LeetCode public GraphQL endpoints work without API keys or secrets.

# CaseForge AI

**Transform client data into executive-ready AI business cases — in minutes.**

CaseForge AI is a full-stack consulting tool built for AI transformation consultants. It takes structured client inputs through a guided multi-step form and generates McKinsey-style AI transformation business cases powered by Anthropic Claude.

## Who It's For

- AI transformation consultants preparing client proposals
- Consultants building portfolio artifacts for job interviews
- Anyone who needs rapid, structured business case generation with financial models, risk matrices, and change management frameworks

## Features

- **3-step guided form** — Client context, problem definition, and AI solution parameters
- **AI-powered generation** — Claude Sonnet 4.6 produces rigorous, C-level business cases
- **9-section deliverable** — Executive summary, financial model, risk matrix, change management, and more
- **PDF export** — Print-ready output via browser print
- **Professional design** — Dark navy consulting aesthetic with sidebar navigation

## Tech Stack

- **Frontend:** React (Vite) + TypeScript + Tailwind CSS
- **Backend:** Express.js + Anthropic Claude API
- **State:** Stateless (sessionStorage, no database)

## Getting Started

### Prerequisites

- Node.js 18+
- Anthropic API key ([console.anthropic.com](https://console.anthropic.com))

### 1. Clone and install

```bash
cd caseforge-ai

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure environment

Create `server/.env` from the example:

```bash
cd server
cp .env.example .env
```

Edit `.env`:

```
ANTHROPIC_API_KEY=your_key_here
PORT=3001
```

### 3. Run locally

Start the backend (terminal 1):

```bash
cd server
npm run dev
```

Start the frontend (terminal 2):

```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Screenshots

<!-- Add screenshots here after testing -->

| Landing Page | Generated Business Case |
|:---:|:---:|
| _Screenshot placeholder_ | _Screenshot placeholder_ |

## Project Structure

```
caseforge-ai/
├── client/          # Vite React app
│   └── src/
│       ├── pages/   # Landing, Generate, Loading, Result
│       └── components/
├── server/          # Express API
│   └── index.js     # POST /api/generate
└── README.md
```

## Deployment

For production, deploy the frontend to [Vercel](https://vercel.com) and the backend to a Node.js host (Railway, Render, etc.). Update the API URL in `client/src/api.ts` to point to your production backend.

---

**Built by Guilherme Menegatti — AI Transformation Consultant**

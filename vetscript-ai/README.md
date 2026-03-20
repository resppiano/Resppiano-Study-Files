# VetScript.AI

AI co-pilot that helps veterans write winning VA personal statements and decode decision letters.

## Quick Start

### Frontend (Next.js)

```bash
cd vetscript-ai
npm install
cp .env.example .env.local   # Add your API keys
npm run dev                    # http://localhost:3000
```

### Backend (FastAPI)

```bash
cd vetscript-ai/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload  # http://localhost:8000
```

## Project Structure

```
vetscript-ai/
├── src/                        # Next.js frontend
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── statement-generator/# 6-step wizard
│   │   ├── decoder/            # Letter decoder
│   │   └── api/                # Next.js API routes
│   ├── components/
│   │   ├── wizard/             # Statement wizard steps
│   │   ├── layout/             # Header, Footer
│   │   └── ui/                 # Shared UI components
│   ├── lib/                    # Prompt templates, utilities
│   └── types/                  # TypeScript types
├── backend/                    # Python FastAPI backend
│   ├── app/
│   │   ├── routers/            # API endpoints
│   │   ├── services/           # AI service layer
│   │   └── prompts/            # Prompt templates
│   └── tests/
├── PRODUCT-PLAN.md
└── package.json
```

## Features (MVP)

- **Statement Generator**: 6-step guided wizard that collects service info, condition details, in-service events, symptoms, nexus, and generates a <750-word personal statement
- **Decision Letter Decoder**: Paste a VA decision letter, get plain-English translation with color-coded sections, next steps, and deadline alerts

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Python FastAPI
- **AI**: Anthropic Claude Sonnet
- **Auth**: Auth0 + ID.me (planned)
- **Payments**: Stripe (planned)

## Disclaimer

VetScript.AI is **not** a law firm and does not provide legal advice. This tool assists with personal-statement drafting only. Always consult a VSO or accredited attorney for legal matters.

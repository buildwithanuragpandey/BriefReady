# BriefReady

**From vague client requests to clear, actionable project briefs.**

BriefReady is an evidence-linked AI workspace for reviewing client project requirements before development begins. It helps freelancers, developers, designers, and small teams identify what is **Confirmed**, what is **Unclear**, and what is **Missing**—without silently converting assumptions into confirmed requirements.

Built by **CodePluse Duo** (Anurag Pandey & Nidhi Chauhan) for Round 2 of the We Code Coders Hackathon.

---

## Key Features

- **No-account analysis workspace:** Paste any client request and analyze it immediately.
- **Evidence-linked requirements:** Confirmed and Unclear items include exact source quotations from the original request.
- **Deterministic source verification:** The backend verifies every quoted phrase against the original request and flags unverified findings as **Needs review**.
- **Clarification questions:** Prioritized, editable questions with one-click copy (individual or all) and removal.
- **Editable project brief & deliverables:** Edit overview, summaries, and deliverables checklist, then copy the complete brief or export as Markdown (`.md`).

---

## Architecture

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide React
- **Backend:** Python, FastAPI, Pydantic, Groq API (`llama-3.3-70b-versatile` configurable via `GROQ_MODEL`)
- **Deployment:** Vercel (frontend) + Render (backend)

---

## Local Setup

### 1. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and set your GROQ_API_KEY
uvicorn app.main:app --reload --port 8000
```

Run backend tests:

```bash
cd backend
.venv/bin/python -m pytest -v
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Build frontend for production:

```bash
cd frontend
npm run build
```

---

## Environment Variables

### Backend (`backend/.env`)

- `GROQ_API_KEY` — Required Groq API key (kept strictly on the backend).
- `GROQ_MODEL` — Groq model name (default: `llama-3.3-70b-versatile`).
- `ALLOWED_ORIGINS` — Comma-separated CORS origins (e.g. `https://your-app.vercel.app`).
- `MAX_INPUT_LENGTH` — Maximum client request length in characters (default: `8000`).
- `AI_TIMEOUT_SECONDS` — Groq API timeout in seconds (default: `30`).

### Frontend (`frontend/.env.local`)

- `VITE_API_BASE_URL` — Backend API base URL (e.g. `http://localhost:8000` or your Render URL).

---

## Deployment

### Backend (Render)

1. Connect this repository to Render using `render.yaml`.
2. Set `GROQ_API_KEY` and `ALLOWED_ORIGINS` (your Vercel frontend URL) in Render's environment variables.

### Frontend (Vercel)

1. Import `frontend/` as the root directory in Vercel.
2. Set `VITE_API_BASE_URL` to your deployed Render backend URL.
3. Deploy.

---

## Known Limitations

- Requires a valid `GROQ_API_KEY` on the backend for live AI analysis.
- Single-request workspace (no persistent database or user accounts in Round 2).

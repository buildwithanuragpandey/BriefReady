# BriefReady

**From vague client requests to clear, actionable project briefs.**

BriefReady is an evidence-linked AI workspace for reviewing client project requirements before development begins. It helps freelancers, developers, designers, and small teams identify what is **Confirmed**, what is **Unclear**, what is **Missing**, and what **Needs Review**—without silently converting assumptions into confirmed requirements.

Built by **Team CodePluse Duo**:
- **Anurag Pandey** — Team Lead, AI and Full-Stack Development Lead
- **Nidhi Chauhan** — Product Research and Quality Assurance Lead

---

## Key Features

- **No-account analysis workspace:** Paste any client request and analyze it immediately.
- **Four-way requirement classification:** Separates **Confirmed**, **Unclear**, **Missing**, and **Needs Review** findings.
- **Deterministic source verification:** Every Confirmed and Unclear item includes a quoted phrase from the original request. The backend normalizes whitespace and smart quotes to verify whether the quote appears in the source text; unverified items are automatically moved to **Needs Review**.
- **Clarification questions:** Prioritized, editable questions with one-click copy (individual or all) and removal.
- **Editable project brief & deliverables:** Edit overview, summaries, and deliverables checklist, then copy the complete brief or export as Markdown (`.md`).

---

## Architecture & Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React
- **Backend:** Python 3.12, FastAPI, Pydantic v2, Groq SDK
- **AI Model:** Configurable via `GROQ_MODEL` (defaults to `openai/gpt-oss-120b`)
- **Deployment:** Vercel (frontend) + Render (backend)

---

## Source Verification Limitations

- Deterministic source verification only confirms that a quoted phrase appears in the original client request. It **does not** guarantee semantic correctness of the AI's interpretation.
- Generated brief summaries are AI-assisted drafts and should always be reviewed and edited by a human before finalizing project scope.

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

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

---

## Environment Variables

### Backend (`backend/.env`)

- `GROQ_API_KEY` — Required Groq API key (kept strictly on the backend).
- `GROQ_MODEL` — Groq model name (default: `openai/gpt-oss-120b`).
- `ALLOWED_ORIGINS` — Comma-separated CORS origins (e.g. `https://brief-ready-woad-nine.vercel.app`).
- `MAX_INPUT_LENGTH` — Maximum client request length in characters (default: `8000`).
- `AI_TIMEOUT_SECONDS` — Groq API timeout in seconds (default: `30`).

### Frontend (`frontend/.env.local`)

- `VITE_API_BASE_URL` — Backend API base URL (e.g. `http://localhost:8000` or your Render URL).

---

## Testing & Build Commands

### Backend Tests
```bash
cd backend
.venv/bin/python -m pytest -v
```

### Frontend Production Build
```bash
cd frontend
npm install
npm run build
```

---

## Deployment

### Backend (Render)
1. Connect this repository to Render using `render.yaml` (or set Root Directory to `backend`, Build Command to `pip install -r requirements.txt`, and Start Command to `uvicorn app.main:app --host 0.0.0.0 --port $PORT`).
2. Set `GROQ_API_KEY`, `GROQ_MODEL=openai/gpt-oss-120b`, and `ALLOWED_ORIGINS` (your Vercel frontend URL).

### Frontend (Vercel)
1. Import `frontend/` as the root directory in Vercel.
2. Set `VITE_API_BASE_URL` to your deployed Render backend URL.
3. Deploy.

---

## Links

- **Live Website:** [Live Website](https://brief-ready-woad-nine.vercel.app/)
- **GitHub Repository:** [GitHub Repository](https://github.com/buildwithanuragpandey/BriefReady.git)*

---

## Known Limitations

- Live AI analysis requires a valid `GROQ_API_KEY` configured on the backend.
- Single-request workspace (no persistent database or user accounts).

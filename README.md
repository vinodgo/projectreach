# MindSpace — Student Mental Health Advocacy Website

A student-built mental health resource website for school districts, featuring AI-powered wellness tools, private journaling, and a moderated community advice wall.

---

## Project Structure

```
mindspace/
├── frontend/          # React + Vite + Tailwind CSS
└── backend/           # Python FastAPI + SQLite
```

---

## Features

| Feature | Description |
|---|---|
| **Home** | Landing page with daily quote and feature overview |
| **Our Mission** | About the club, founders, and values |
| **Resources** | Crisis hotlines, therapist finders, school resources |
| **Journal** | Private self-reflection prompts + gratitude corner (localStorage only) |
| **Student Health** | Engaging guides on stress, exam anxiety, burnout, imposter syndrome |
| **Breathing Tool** | 4 breathing patterns with animated visual guide |
| **Overthinking Tool** | Timed writing → AI-generated solutions + affirmations |
| **Goal Setter** | AI breaks big goals into weekly milestones (saved locally) |
| **Thought Reframer** | CBT-based AI tool to reframe negative thoughts |
| **Advice Wall** | Anonymous submissions, admin moderation before publishing |
| **Admin Dashboard** | Analytics + advice moderation at `/admin` |

---

## Setup

### Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your ANTHROPIC_API_KEY and ADMIN_SECRET

uvicorn main:app --reload
# API runs at http://localhost:8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:5173
```

---

## Environment Variables

### `backend/.env`

```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
ADMIN_SECRET=choose_a_strong_password_here
FRONTEND_URL=https://your-deployed-frontend.com
```

Get your Anthropic API key at: https://console.anthropic.com

---

## Admin Dashboard

Visit `/admin` on the frontend. You'll need to enter your `ADMIN_SECRET` to:
- View site analytics (total visits, page breakdown, tool usage)
- Moderate pending advice wall submissions (approve or delete)

---

## Privacy Architecture

- **Journal entries, gratitudes, and goals** → stored only in the user's browser via `localStorage`. Never sent to any server.
- **AI tool inputs** (overthinking, CBT reframe) → sent to the backend for processing only, never stored in the database.
- **Advice wall submissions** → stored in the database, reviewed by admin before publishing.
- **Analytics** → only page names and tool names are tracked (no user identifiers).

---

## Hosting Recommendations

### Option 1: Vercel + Railway (Recommended for simplicity)

| Service | What it hosts | Free tier? |
|---|---|---|
| [Vercel](https://vercel.com) | React frontend | Yes — excellent free tier |
| [Railway](https://railway.app) | FastAPI backend + SQLite | Yes — $5/mo after free usage |

**Steps:**
1. Push this repo to GitHub
2. Connect `frontend/` to Vercel — it auto-detects Vite
3. Connect `backend/` to Railway — add your env vars in the Railway dashboard
4. Set `FRONTEND_URL` in Railway to your Vercel URL
5. Set `VITE_API_URL` in Vercel to your Railway URL (update `frontend/src/utils/api.js` baseURL)

### Option 2: Netlify + Render

| Service | What it hosts | Free tier? |
|---|---|---|
| [Netlify](https://netlify.com) | React frontend | Yes |
| [Render](https://render.com) | FastAPI backend | Yes (spins down after inactivity) |

### Option 3: Vercel + Supabase (Best for scaling)

If you outgrow SQLite, replace it with [Supabase](https://supabase.com) (free PostgreSQL). Update `DATABASE_URL` in the backend.

### Option 4: School-hosted

Many school districts have servers or can host via Google Cloud for Education, Microsoft Azure for Students, or GitHub Education Pack (free credits).

---

## Upgrading the Database

For production, replace SQLite with PostgreSQL:

```python
# backend/database.py
SQLALCHEMY_DATABASE_URL = "postgresql://user:password@host/dbname"
# Remove connect_args={"check_same_thread": False}
```

Install: `pip install psycopg2-binary`

---

## Making It Your Own

- **`frontend/src/pages/Mission.jsx`** — Replace founder names/bios with real ones
- **`frontend/src/pages/Home.jsx`** — Update the daily quotes array
- **`frontend/src/pages/StudentHealth.jsx`** — Add/remove topics as needed
- **Colors** — The primary color is `#9b87f5` (lavender/purple). Find/replace to rebrand.
- **Site name** — Search for "MindSpace" to rebrand throughout

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router v7, Lucide Icons, Axios
- **Backend:** Python 3, FastAPI, SQLAlchemy, SQLite, Anthropic SDK
- **AI:** Claude Sonnet (via Anthropic API) for overthinking tool, CBT reframer, goal setter

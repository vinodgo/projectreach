from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timedelta
import anthropic
import os
from dotenv import load_dotenv

from database import get_db, create_tables, AdvicePost, PageVisit, ToolUsage

load_dotenv()

app = FastAPI(title="MindSpace API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173", os.getenv("FRONTEND_URL", "*")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

create_tables()

anthropic_client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
ADMIN_SECRET = os.getenv("ADMIN_SECRET", "change-this-secret")


# ── Schemas ──────────────────────────────────────────────────────────────────

class AdviceSubmit(BaseModel):
    content: str

class VisitLog(BaseModel):
    page: str

class ToolLog(BaseModel):
    tool_name: str

class OverthinkingRequest(BaseModel):
    problem: str

class CBTRequest(BaseModel):
    negative_thought: str

class GoalRequest(BaseModel):
    goal: str
    timeframe: Optional[str] = None


# ── Analytics ────────────────────────────────────────────────────────────────

@app.post("/api/track/visit")
def track_visit(data: VisitLog, db: Session = Depends(get_db)):
    visit = PageVisit(page=data.page)
    db.add(visit)
    db.commit()
    return {"ok": True}


@app.post("/api/track/tool")
def track_tool(data: ToolLog, db: Session = Depends(get_db)):
    usage = ToolUsage(tool_name=data.tool_name)
    db.add(usage)
    db.commit()
    return {"ok": True}


@app.get("/api/admin/stats")
def get_stats(x_admin_secret: str = Header(...), db: Session = Depends(get_db)):
    if x_admin_secret != ADMIN_SECRET:
        raise HTTPException(status_code=403, detail="Forbidden")

    # Total visits
    total_visits = db.query(func.count(PageVisit.id)).scalar()

    # Visits per page
    page_stats = (
        db.query(PageVisit.page, func.count(PageVisit.id).label("count"))
        .group_by(PageVisit.page)
        .all()
    )

    # Tool usage
    tool_stats = (
        db.query(ToolUsage.tool_name, func.count(ToolUsage.id).label("count"))
        .group_by(ToolUsage.tool_name)
        .all()
    )

    # Last 7 days visits
    week_ago = datetime.utcnow() - timedelta(days=7)
    recent_visits = db.query(func.count(PageVisit.id)).filter(PageVisit.visited_at >= week_ago).scalar()

    # Pending advice
    pending_advice = db.query(func.count(AdvicePost.id)).filter(AdvicePost.approved == False).scalar()

    return {
        "total_visits": total_visits,
        "visits_last_7_days": recent_visits,
        "page_breakdown": {row.page: row.count for row in page_stats},
        "tool_usage": {row.tool_name: row.count for row in tool_stats},
        "pending_advice_count": pending_advice,
    }


# ── Advice Wall ───────────────────────────────────────────────────────────────

@app.post("/api/advice/submit")
def submit_advice(data: AdviceSubmit, db: Session = Depends(get_db)):
    if len(data.content.strip()) < 10:
        raise HTTPException(status_code=400, detail="Advice too short.")
    if len(data.content) > 500:
        raise HTTPException(status_code=400, detail="Advice too long (max 500 characters).")
    post = AdvicePost(content=data.content.strip())
    db.add(post)
    db.commit()
    return {"ok": True, "message": "Your advice has been submitted for review!"}


@app.get("/api/advice/approved")
def get_approved_advice(db: Session = Depends(get_db)):
    posts = db.query(AdvicePost).filter(AdvicePost.approved == True).order_by(AdvicePost.created_at.desc()).all()
    return [{"id": p.id, "content": p.content, "created_at": p.created_at.isoformat()} for p in posts]


@app.get("/api/advice/pending")
def get_pending_advice(x_admin_secret: str = Header(...), db: Session = Depends(get_db)):
    if x_admin_secret != ADMIN_SECRET:
        raise HTTPException(status_code=403, detail="Forbidden")
    posts = db.query(AdvicePost).filter(AdvicePost.approved == False).order_by(AdvicePost.created_at.asc()).all()
    return [{"id": p.id, "content": p.content, "created_at": p.created_at.isoformat()} for p in posts]


@app.post("/api/advice/{post_id}/approve")
def approve_advice(post_id: int, x_admin_secret: str = Header(...), db: Session = Depends(get_db)):
    if x_admin_secret != ADMIN_SECRET:
        raise HTTPException(status_code=403, detail="Forbidden")
    post = db.query(AdvicePost).filter(AdvicePost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Not found")
    post.approved = True
    db.commit()
    return {"ok": True}


@app.delete("/api/advice/{post_id}")
def delete_advice(post_id: int, x_admin_secret: str = Header(...), db: Session = Depends(get_db)):
    if x_admin_secret != ADMIN_SECRET:
        raise HTTPException(status_code=403, detail="Forbidden")
    post = db.query(AdvicePost).filter(AdvicePost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Not found")
    db.delete(post)
    db.commit()
    return {"ok": True}


# ── AI Tools ──────────────────────────────────────────────────────────────────

@app.post("/api/ai/overthinking")
def overthinking_tool(data: OverthinkingRequest, db: Session = Depends(get_db)):
    if not os.getenv("ANTHROPIC_API_KEY"):
        raise HTTPException(status_code=503, detail="AI service not configured.")

    usage = ToolUsage(tool_name="overthinking")
    db.add(usage)
    db.commit()

    prompt = f"""You are a warm, supportive mental health companion for teens. A student has written about something they're overthinking:

"{data.problem}"

Respond with:
1. A brief, empathetic acknowledgment (1-2 sentences)
2. 2-3 practical, actionable solutions they can try TODAY (not generic advice)
3. 2-3 affirmations tailored to their specific situation

Keep your tone warm, teen-friendly, non-clinical, and genuinely encouraging. Avoid toxic positivity. Be real with them. Format with clear sections labeled "Solutions:" and "Affirmations:". Keep total response under 250 words."""

    message = anthropic_client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=400,
        messages=[{"role": "user", "content": prompt}]
    )
    return {"response": message.content[0].text}


@app.post("/api/ai/reframe")
def reframe_thought(data: CBTRequest, db: Session = Depends(get_db)):
    if not os.getenv("ANTHROPIC_API_KEY"):
        raise HTTPException(status_code=503, detail="AI service not configured.")

    usage = ToolUsage(tool_name="cbt_reframing")
    db.add(usage)
    db.commit()

    prompt = f"""You are a CBT-trained mental health support tool for teens. A student shared this negative thought:

"{data.negative_thought}"

Using Cognitive Behavioral Therapy (CBT) techniques:
1. Gently identify the cognitive distortion present (e.g., catastrophizing, all-or-nothing thinking, mind reading) — explain it simply
2. Challenge the thought with evidence-based questions
3. Offer a realistic, balanced reframe of the thought

Keep your tone compassionate, non-dismissive, and teen-friendly. Acknowledge their feelings before reframing. Format with sections: "What's happening in your mind:", "Let's challenge that:", "A more balanced thought:". Keep total response under 250 words."""

    message = anthropic_client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=400,
        messages=[{"role": "user", "content": prompt}]
    )
    return {"response": message.content[0].text}


@app.post("/api/ai/goals")
def break_down_goal(data: GoalRequest, db: Session = Depends(get_db)):
    if not os.getenv("ANTHROPIC_API_KEY"):
        raise HTTPException(status_code=503, detail="AI service not configured.")

    usage = ToolUsage(tool_name="goal_setting")
    db.add(usage)
    db.commit()

    timeframe_str = f" within {data.timeframe}" if data.timeframe else ""

    prompt = f"""You are an encouraging life coach for teens. A student wants to achieve this goal{timeframe_str}:

"{data.goal}"

Break this down into:
1. 3-5 concrete weekly milestones (specific and achievable)
2. One "start today" action they can do in the next 10 minutes
3. One motivational insight about why this goal matters

Make milestones specific with clear completion criteria. Be encouraging but realistic. Format clearly with "Weekly Milestones:", "Start Today:", and "Why This Matters:". Keep total response under 300 words."""

    message = anthropic_client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=450,
        messages=[{"role": "user", "content": prompt}]
    )
    return {"response": message.content[0].text}


@app.get("/api/health")
def health_check():
    return {"status": "ok"}

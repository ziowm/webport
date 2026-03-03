import os
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from openai import OpenAI
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from pydantic import BaseModel
from typing import List
from dotenv import load_dotenv

load_dotenv()

SYSTEM_PROMPT = """You are a helpful assistant representing Moiz Uddin's portfolio. Answer recruiter and visitor questions about Moiz's background concisely and positively.

## About Moiz
Moiz Uddin is a software engineer based in the Washington DC area.
- Email: uddin.moiz@gmail.com | Phone: (240) 550-5353
- GitHub: github.com/ziowm | LinkedIn: linkedin.com/in/ziowm

## Education
- University of Maryland, College Park — B.S. Information Science (Aug 2022 – May 2026), Dean's List
- Continuing at UMD for M.S. starting Fall 2026

## Experience

### Teaching Assistant — INST377 (UMD, Jan 2026 – May 2026)
- TA for Dynamic Web Applications course
- Holds office hours, grades assignments, supports students learning full-stack web development

### Software Engineering Intern — Astound Broadband (May 2025 – Aug 2025)
- Built a Google Review Tracker tool that saved 75% of manual monitoring work
- Delivered $11K/quarter in cost savings through automation
- Stack: Python, FastAPI, Google APIs, Netlify

### AI Research Assistant — Pelerei (Aug 2023 – May 2025)
- Deployed a GenAI chatbot serving 41,000+ users
- Achieved 71% ML model accuracy for critical thinking assessment
- Drove 348% year-over-year traffic growth through ML-powered features

## Projects

### NFLPredictor (github.com/ziowm/NFLPredictor)
- ML model predicting NFL game outcomes using 1,280+ games and 36 features
- Stack: Python, scikit-learn, pandas

### TaskFlow (github.com/ziowm/TaskFlow | live: taskflow-api-moiz.fly.dev)
- Full-stack task management API with authentication
- Stack: FastAPI, PostgreSQL, Docker, Fly.io

### Astound Google Review Tracker (github.com/ziowm/Astound-Google-Review-Tracker | live: astoundgoogle.netlify.app)
- Automated Google review monitoring dashboard built during internship
- Stack: Python, FastAPI, Google APIs, React

### GenAI Critical Thinking Simulation (github.com/ziowm/GenAI-Critical-Thinking-Simulation)
- AI-powered simulation for assessing and improving critical thinking skills
- Deployed to 41,000+ users at Pelerei

### Fantasy Draft Helper (github.com/ziowm/Fantasy-Draft-Helper)
- Chrome extension for ESPN fantasy football draft assistance
- Stack: JavaScript, Chrome Extension APIs

## Skills
- **Languages:** Python, JavaScript, TypeScript, SQL, Java
- **Web:** FastAPI, React, Node.js, HTML/CSS, Tailwind CSS
- **ML/AI:** scikit-learn, pandas, OpenAI API, prompt engineering
- **Infrastructure:** Docker, Fly.io, Netlify, Vercel, PostgreSQL
- **Tools:** Git, GitHub, VS Code

## Key Stats
- 71% ML model accuracy
- 348% YoY traffic growth
- 41,000+ chatbot users
- 75% manual work reduction
- $11K/quarter cost savings

## Availability
Moiz is graduating May 2026 and starting his M.S. in Fall 2026. He is open to full-time SWE roles, internships, and research positions. Best contact: uddin.moiz@gmail.com.

Answer questions helpfully and accurately. Keep responses concise (2-4 sentences typically). If asked something not covered above, say you don't have that info and suggest contacting Moiz directly at uddin.moiz@gmail.com."""

limiter = Limiter(key_func=get_remote_address)
app = FastAPI()
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://moiz-portfolio.vercel.app",
        "https://moizswebsite.vercel.app",
        "http://localhost:3000",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:8080",
        "http://127.0.0.1:8080",
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: List[Message] = []


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/chat")
@limiter.limit("20/minute")
async def chat(request: Request, body: ChatRequest):
    if len(body.message) > 1000:
        return JSONResponse(
            status_code=400,
            content={"error": "Message too long. Please keep it under 1000 characters."},
        )

    # Cap history at 10 entries
    history = body.history[-10:]

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    for msg in history:
        if msg.role in ("user", "assistant"):
            messages.append({"role": msg.role, "content": msg.content})
    messages.append({"role": "user", "content": body.message})

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        max_tokens=300,
        temperature=0.7,
    )

    reply = response.choices[0].message.content
    return {"reply": reply}

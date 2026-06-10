# Robo Advisor for Portfolio and Tax Management

## Project Description

A multi-functional Robo Advisor capable of:

1. **Managing and analyzing** user investment portfolios using financial metrics and Modern Portfolio Theory
2. **Providing actionable investment insights** using AI-powered analysis (Llama 3.3 70B via Groq)
3. **Consulting on tax-related queries** by integrating retrieval and generative AI techniques (RAG)

The system integrates user-friendly interfaces for portfolio updates, comprehensive portfolio evaluations, and AI-driven tax advisory services. It leverages yfinance, LangChain, and Groq's Llama 3.3 70B for seamless functionality.

---

## Architecture

```
Agentic-rag/
├── backend/                               # FastAPI — deployed on Render (Web Service)
│   ├── main.py                            # App entry + RAG pipeline startup
│   ├── requirements.txt
│   ├── The Fiscal Code of Germany.pdf    # RAG source document
│   ├── routers/
│   │   ├── portfolio.py                   # /api/portfolio/* endpoints
│   │   └── tax.py                         # /api/tax/* endpoints
│   ├── services/
│   │   ├── portfolio_service.py           # yfinance + Groq logic
│   │   └── tax_service.py                 # LangChain RAG advisor
│   └── models/schemas.py                  # Pydantic request/response models
│
├── frontend/                              # React + Vite — deployed on Render (Static Site)
│   └── src/
│       ├── App.tsx                        # Root with tab state + shared username
│       ├── api/client.ts                  # All fetch calls to backend
│       ├── hooks/ (usePortfolio, useTax)
│       └── components/
│           ├── layout/ (Header, TabBar)
│           ├── portfolio/ (Manager, AddStockForm, PortfolioTable)
│           ├── analysis/ (PortfolioAnalysis, MetricsTable, AiAnalysis)
│           └── tax/ (TaxAdvisor, QueryInput, TaxResponse)
│
└── render.yaml                            # Render deployment config (both services)
```

---

## Features

### Portfolio Manager (Tab 1)
- Add/update stock positions (ticker, units, average cost)
- Data saved per user nickname in JSON files
- Live holdings table

### Portfolio Analysis (Tab 2)
- Fetches 1-year historical prices and live metrics via yfinance
- Calculates expected returns and covariance (Modern Portfolio Theory)
- Llama 3.3 70B generates actionable portfolio insights
- Color-coded gain/loss display

### Tax Advisor (Tab 3)
- Ensemble retrieval: BM25 (keyword) + FAISS (semantic) on the Fiscal Code of Germany
- Llama 3.3 70B generates concise, grounded answers
- Example query chips for quick start

---

## Local Development

### Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # then add your GROQ_API_KEY
uvicorn main:app --reload
```

API docs available at `http://localhost:8000/docs`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env          # VITE_API_URL=http://localhost:8000
npm run dev
```

App available at `http://localhost:5173`

---

## Deployment on Render

Both backend and frontend are deployed on Render using `render.yaml` at the root of the repo.

### Steps

1. Push this repo to GitHub.
2. Go to [render.com](https://render.com) → **New Blueprint** → connect the repo.
3. Render will detect `render.yaml` and create two services:
   - `robo-advisor-api` (Web Service — FastAPI)
   - `robo-advisor-frontend` (Static Site — React)

4. In the Render dashboard, set these environment variables **before deploying**:
   - **`robo-advisor-api`**: `GROQ_API_KEY` (your Groq key, mark as Secret)
   - **`robo-advisor-api`**: `ALLOWED_ORIGINS` = URL of your frontend static site (e.g. `https://robo-advisor-frontend.onrender.com`)
   - **`robo-advisor-frontend`**: `VITE_API_URL` = URL of your backend (e.g. `https://robo-advisor-api.onrender.com`)

5. Deploy both services.

### Known Limitations (Render Free Tier)

- **Cold starts**: The backend sleeps after 15 minutes of inactivity. The first request after waking takes ~60–90 seconds (PDF loading + embedding model download).
- **Ephemeral filesystem**: Portfolio JSON files in `data/` are lost when the service restarts. For persistent storage, a database would be needed.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `POST` | `/api/portfolio/update` | Add/update a stock position |
| `GET` | `/api/portfolio/{username}` | Get current portfolio |
| `POST` | `/api/portfolio/evaluate` | Full AI-powered evaluation (20–30s) |
| `POST` | `/api/tax/consult` | RAG tax law query (10–20s) |

---

## Key Dependencies

| Package | Role |
|---------|------|
| fastapi + uvicorn | Web framework |
| langchain 0.3.12 | LLM orchestration |
| langchain-community | BM25, FAISS, PDF loader |
| langchain-groq | ChatGroq LLM |
| langchain-huggingface | HuggingFace embeddings |
| groq | Direct Groq API client |
| sentence-transformers | all-MiniLM-L6-v2 embeddings |
| faiss-cpu | Vector store |
| yfinance ≥ 1.0 | Live market data |
| react + vite | Frontend framework |
| react-markdown | Markdown rendering for LLM output |
| tailwindcss | UI styling |

---

## Prerequisites

- A Groq API key (free) — obtainable at [console.groq.com](https://console.groq.com)
- Node.js ≥ 18 (for local frontend development)
- Python ≥ 3.10

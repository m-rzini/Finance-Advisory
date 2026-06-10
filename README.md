# Agentic RAG — Robo Advisor for Portfolio and Tax Management

An agentic RAG system that combines financial portfolio analysis with a tax advisor powered by a hybrid retrieval system (BM25 + FAISS).

## Features

- **Portfolio Management** — Track assets, calculate returns, gain/loss, EPS, dividend yield, market cap and more via live market data (yfinance)
- **AI Portfolio Analysis** — LLM analysis (Llama 3.3 70B via Groq) based on Modern Portfolio Theory
- **Tax Advisor (RAG)** — Question answering over the German Fiscal Code using a hybrid BM25 + FAISS retriever

## Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/) — Python package manager
- A Groq API key (free) — obtainable at [console.groq.com](https://console.groq.com)

## Setup

1. **Clone the repo and install dependencies**

   ```bash
   git clone <repo-url>
   cd Agentic-rag
   uv sync
   ```

2. **Configure your API key**

   Edit `.env`:
   ```
   GROQ_API_KEY=gsk_...your_key...
   ```

3. **Launch Jupyter Lab**

   ```bash
   uv run jupyter lab
   ```

   Open `Capstone project - agentic RAG.ipynb` and run all cells (**Kernel > Restart Kernel and Run All Cells**).

## Project Structure

```
Agentic-rag/
├── Capstone project - agentic RAG.ipynb   # Main notebook
├── The Fiscal Code of Germany.pdf         # Source document for RAG
├── pyproject.toml                         # Dependencies (uv)
├── uv.lock                                # Locked dependency versions
├── .python-version                        # Python 3.12
├── .env                                   # API keys (gitignored)
└── data/                                  # User portfolio files (gitignored)
```

## Key Dependencies

| Package | Version | Role |
|---|---|---|
| langchain | 0.3.12 | Orchestration |
| langchain-community | 0.3.12 | BM25, FAISS, PDF loader |
| langchain-groq | latest | ChatGroq LLM |
| langchain-huggingface | ~0.1 | HuggingFaceEmbeddings |
| groq | latest | Portfolio analysis (direct API) |
| sentence-transformers | ~3.4 | Embeddings (all-MiniLM-L6-v2) |
| faiss-cpu | latest | Vector store |
| yfinance | >=1.0 | Live market data |

## Usage

Run `start()` in the last notebook cell and choose an option:

```
[1] update portfolio   — add or update an asset (ticker, units, avg cost)
[2] evaluate portfolio — get an AI analysis of your portfolio (Llama 3.3 70B)
[3] Consult tax law    — ask a question about German tax law (RAG)
```

### Example tax law queries

```
What are the penalties for late tax payment in Germany?
What is the statute of limitations for tax assessments in Germany?
How can a taxpayer appeal against a tax assessment in Germany?
```

import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Build RAG pipeline once at startup
    from langchain.retrievers import EnsembleRetriever
    from langchain_community.document_loaders import PyPDFLoader
    from langchain_community.retrievers import BM25Retriever
    from langchain_community.vectorstores import FAISS
    from langchain_huggingface import HuggingFaceEmbeddings

    pdf_path = os.path.join(os.path.dirname(__file__), "The Fiscal Code of Germany.pdf")
    loader = PyPDFLoader(pdf_path)
    pages = loader.load_and_split()

    bm25_retriever = BM25Retriever.from_documents(pages)
    bm25_retriever.k = 2

    embedding_model = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    faiss_db = FAISS.from_documents(pages, embedding_model)
    faiss_retriever = faiss_db.as_retriever(search_kwargs={"k": 2})

    app.state.ensemble_retriever = EnsembleRetriever(
        retrievers=[bm25_retriever, faiss_retriever],
        weights=[0.4, 0.6],
    )
    print("RAG pipeline initialized.")
    yield
    # Cleanup (none needed)


app = FastAPI(title="Robo Advisor API", version="1.0.0", lifespan=lifespan)

# CORS — allow the frontend origin
allowed_origins_raw = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173")
allowed_origins = [o.strip() for o in allowed_origins_raw.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

from routers import portfolio, tax  # noqa: E402

app.include_router(portfolio.router, prefix="/api/portfolio", tags=["portfolio"])
app.include_router(tax.router, prefix="/api/tax", tags=["tax"])


@app.get("/")
async def health():
    return {"status": "ok", "service": "Robo Advisor API"}

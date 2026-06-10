import asyncio

from fastapi import APIRouter, HTTPException, Request

from models.schemas import TaxConsultRequest, TaxConsultResponse
from services import tax_service

router = APIRouter()


@router.post("/consult", response_model=TaxConsultResponse)
async def consult_tax(body: TaxConsultRequest, request: Request):
    retriever = getattr(request.app.state, "ensemble_retriever", None)
    if retriever is None:
        raise HTTPException(status_code=503, detail="RAG system not initialized")
    try:
        answer = await asyncio.to_thread(tax_service.consult, body.query, retriever)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Tax consultation failed: {str(e)}")
    return TaxConsultResponse(answer=answer)

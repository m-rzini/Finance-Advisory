import asyncio

from fastapi import APIRouter, HTTPException

from models.schemas import (
    EvaluatePortfolioRequest,
    MessageResponse,
    PortfolioDataResponse,
    PortfolioEvaluationResponse,
    UpdatePortfolioRequest,
)
from services import portfolio_service

router = APIRouter()


@router.post("/update", response_model=MessageResponse)
async def update_portfolio(body: UpdatePortfolioRequest):
    await asyncio.to_thread(
        portfolio_service.save_user_portfolio,
        body.username,
        body.ticker,
        body.units,
        body.avg_cost,
    )
    return MessageResponse(
        message="Portfolio updated",
        username=body.username,
        ticker=body.ticker.upper(),
    )


@router.get("/{username}", response_model=PortfolioDataResponse)
async def get_portfolio(username: str):
    try:
        data = await asyncio.to_thread(portfolio_service.load_portfolio, username)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No portfolio found for user: {username}")
    return PortfolioDataResponse(assets=data)


@router.post("/evaluate", response_model=PortfolioEvaluationResponse)
async def evaluate_portfolio(body: EvaluatePortfolioRequest):
    try:
        result = await asyncio.to_thread(portfolio_service.evaluate_portfolio, body.username)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No portfolio found for user: {body.username}")
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Evaluation failed: {str(e)}")
    return result

from pydantic import BaseModel, Field
from typing import Optional


class UpdatePortfolioRequest(BaseModel):
    username: str = Field(..., min_length=1)
    ticker: str = Field(..., min_length=1)
    units: int = Field(..., ge=0)
    avg_cost: float = Field(..., ge=0)


class EvaluatePortfolioRequest(BaseModel):
    username: str = Field(..., min_length=1)


class TaxConsultRequest(BaseModel):
    query: str = Field(..., min_length=3, max_length=1000)


class AssetSummary(BaseModel):
    asset_name: str
    units: int
    avg_cost: float
    current_price: float
    current_value: float
    gain_loss: float


class PortfolioSummaryResponse(BaseModel):
    total_value: float
    total_gain_loss: float
    assets: list[AssetSummary]


class StockMetrics(BaseModel):
    units_held: int
    avg_cost: float
    current_price: Optional[float] = None
    previous_close: Optional[float] = None
    week_52_high: Optional[float] = None
    week_52_low: Optional[float] = None
    market_cap: Optional[float] = None
    dividend_yield: Optional[float] = None
    pe_ratio: Optional[float] = None
    eps: Optional[float] = None


class PortfolioEvaluationResponse(BaseModel):
    summary: PortfolioSummaryResponse
    metrics: dict[str, StockMetrics]
    ai_analysis: str


class PortfolioDataResponse(BaseModel):
    assets: dict


class TaxConsultResponse(BaseModel):
    answer: str


class MessageResponse(BaseModel):
    message: str
    username: str
    ticker: str

import json
import os
from typing import Optional

import numpy as np
import pandas as pd
import yfinance as yf
from groq import Groq

from models.schemas import (
    AssetSummary,
    PortfolioEvaluationResponse,
    PortfolioSummaryResponse,
    StockMetrics,
)


def _normalize_username(username: str) -> str:
    return "_".join(username.lower().split())


def _portfolio_path(username: str) -> str:
    name = _normalize_username(username)
    return os.path.join("data", f"{name}_portfolio.json")


def save_user_portfolio(username: str, ticker: str, units: int, avg_cost: float) -> None:
    os.makedirs("data", exist_ok=True)
    file_path = _portfolio_path(username)

    if os.path.exists(file_path):
        with open(file_path, "r") as f:
            try:
                existing = json.load(f)
            except json.JSONDecodeError:
                existing = {}
    else:
        existing = {}

    existing[ticker.upper()] = {
        "asset_name": ticker.upper(),
        "units": units,
        "avg_cost": avg_cost,
    }

    with open(file_path, "w") as f:
        json.dump(existing, f, indent=4)


def load_portfolio(username: str) -> dict:
    file_path = _portfolio_path(username)
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"No portfolio found for user: {username}")
    with open(file_path, "r") as f:
        return json.load(f)


def get_stock_metrics(portfolio_data: dict) -> tuple[pd.DataFrame, dict]:
    assets = list(portfolio_data.keys())
    price_data = yf.download(assets, period="1y", auto_adjust=True, progress=False)["Close"]

    if isinstance(price_data, pd.Series):
        price_data = price_data.to_frame(name=assets[0])

    metrics = {}
    for asset in assets:
        ticker = yf.Ticker(asset)
        fi = ticker.fast_info
        try:
            info = ticker.info
        except Exception:
            info = {}

        def safe(val):
            if val is None or (isinstance(val, float) and np.isnan(val)):
                return None
            return val

        metrics[asset] = {
            "units_held": portfolio_data[asset]["units"],
            "avg_cost": portfolio_data[asset]["avg_cost"],
            "current_price": safe(getattr(fi, "last_price", None)),
            "previous_close": safe(getattr(fi, "previous_close", None)),
            "52_week_high": safe(getattr(fi, "year_high", None)),
            "52_week_low": safe(getattr(fi, "year_low", None)),
            "market_cap": safe(getattr(fi, "market_cap", None)),
            "dividend_yield": safe(info.get("dividendYield")),
            "pe_ratio": safe(info.get("trailingPE")),
            "eps": safe(info.get("trailingEps")),
        }

    return price_data, metrics


def calculate_returns(prices: pd.DataFrame) -> tuple[Optional[object], Optional[object]]:
    try:
        if prices.shape[1] < 2:
            return None, None
        returns = prices.pct_change().dropna()
        return returns.mean(), returns.cov()
    except Exception:
        return None, None


def portfolio_analysis(metrics: dict, expected_returns, covariance_matrix) -> str:
    client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    system_prompt = (
        "You are a portfolio manager responsible for analyzing and optimizing investment portfolios. "
        "Apply Modern Portfolio Theory where relevant, and use Earnings per Share (EPS) to achieve a "
        "balanced risk-return profile. Provide actionable insights to help users make informed investment "
        "decisions, focusing on practical recommendations rather than explaining portfolio metrics."
    )

    er_text = expected_returns.to_string() if expected_returns is not None else "N/A (single asset)"
    cov_text = covariance_matrix.to_string() if covariance_matrix is not None else "N/A (single asset)"

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": system_prompt},
            {
                "role": "user",
                "content": (
                    f"Portfolio metrics: {metrics}.\n"
                    f"Expected returns: {er_text}\n"
                    f"Covariance matrix: {cov_text}"
                ),
            },
        ],
    )
    return response.choices[0].message.content


def evaluate_portfolio(username: str) -> PortfolioEvaluationResponse:
    portfolio_data = load_portfolio(username)

    price_data, raw_metrics = get_stock_metrics(portfolio_data)
    expected_returns, covariance_matrix = calculate_returns(price_data)

    total_value = 0.0
    total_gain_loss = 0.0
    assets_summary = []
    typed_metrics = {}

    for symbol, m in raw_metrics.items():
        units = m["units_held"]
        avg_cost = m["avg_cost"]
        current_price = m["current_price"] or 0.0
        current_value = units * current_price
        gain_loss = (current_price - avg_cost) * units

        total_value += current_value
        total_gain_loss += gain_loss

        assets_summary.append(
            AssetSummary(
                asset_name=symbol,
                units=units,
                avg_cost=avg_cost,
                current_price=current_price,
                current_value=current_value,
                gain_loss=gain_loss,
            )
        )

        typed_metrics[symbol] = StockMetrics(
            units_held=units,
            avg_cost=avg_cost,
            current_price=m.get("current_price"),
            previous_close=m.get("previous_close"),
            week_52_high=m.get("52_week_high"),
            week_52_low=m.get("52_week_low"),
            market_cap=m.get("market_cap"),
            dividend_yield=m.get("dividend_yield"),
            pe_ratio=m.get("pe_ratio"),
            eps=m.get("eps"),
        )

    ai_analysis = portfolio_analysis(raw_metrics, expected_returns, covariance_matrix)

    return PortfolioEvaluationResponse(
        summary=PortfolioSummaryResponse(
            total_value=total_value,
            total_gain_loss=total_gain_loss,
            assets=assets_summary,
        ),
        metrics=typed_metrics,
        ai_analysis=ai_analysis,
    )

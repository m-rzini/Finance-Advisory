export interface UpdatePortfolioRequest {
  username: string;
  ticker: string;
  units: number;
  avg_cost: number;
}

export interface AssetSummary {
  asset_name: string;
  units: number;
  avg_cost: number;
  current_price: number;
  current_value: number;
  gain_loss: number;
}

export interface PortfolioSummaryResponse {
  total_value: number;
  total_gain_loss: number;
  assets: AssetSummary[];
}

export interface StockMetrics {
  units_held: number;
  avg_cost: number;
  current_price: number | null;
  previous_close: number | null;
  week_52_high: number | null;
  week_52_low: number | null;
  market_cap: number | null;
  dividend_yield: number | null;
  pe_ratio: number | null;
  eps: number | null;
}

export interface PortfolioEvaluationResponse {
  summary: PortfolioSummaryResponse;
  metrics: Record<string, StockMetrics>;
  ai_analysis: string;
}

export interface PortfolioDataResponse {
  assets: Record<string, { asset_name: string; units: number; avg_cost: number }>;
}

export interface TaxConsultResponse {
  answer: string;
}

import type {
  PortfolioDataResponse,
  PortfolioEvaluationResponse,
  TaxConsultResponse,
  UpdatePortfolioRequest,
} from "../types";

const BASE_URL = (import.meta.env.VITE_API_URL as string) || "http://localhost:8000";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(body.detail || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function updatePortfolio(data: UpdatePortfolioRequest): Promise<void> {
  const res = await fetch(`${BASE_URL}/api/portfolio/update`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  await handleResponse(res);
}

export async function getPortfolio(username: string): Promise<PortfolioDataResponse> {
  const res = await fetch(`${BASE_URL}/api/portfolio/${encodeURIComponent(username)}`);
  return handleResponse<PortfolioDataResponse>(res);
}

export async function evaluatePortfolio(username: string): Promise<PortfolioEvaluationResponse> {
  const res = await fetch(`${BASE_URL}/api/portfolio/evaluate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  return handleResponse<PortfolioEvaluationResponse>(res);
}

export async function consultTax(query: string): Promise<TaxConsultResponse> {
  const res = await fetch(`${BASE_URL}/api/tax/consult`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  return handleResponse<TaxConsultResponse>(res);
}

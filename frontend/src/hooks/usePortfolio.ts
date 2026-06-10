import { useState } from "react";
import * as api from "../api/client";
import type {
  PortfolioDataResponse,
  PortfolioEvaluationResponse,
  UpdatePortfolioRequest,
} from "../types";

export function usePortfolio() {
  const [portfolio, setPortfolio] = useState<PortfolioDataResponse | null>(null);
  const [evaluation, setEvaluation] = useState<PortfolioEvaluationResponse | null>(null);
  const [isLoadingPortfolio, setIsLoadingPortfolio] = useState(false);
  const [isLoadingEvaluation, setIsLoadingEvaluation] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchPortfolio(username: string) {
    if (!username.trim()) return;
    setIsLoadingPortfolio(true);
    setError(null);
    try {
      const data = await api.getPortfolio(username);
      setPortfolio(data);
    } catch (e: unknown) {
      if (e instanceof Error && e.message.includes("404")) {
        setPortfolio({ assets: {} });
      } else {
        setError(e instanceof Error ? e.message : "Failed to load portfolio");
      }
    } finally {
      setIsLoadingPortfolio(false);
    }
  }

  async function addStock(data: UpdatePortfolioRequest) {
    setIsLoadingPortfolio(true);
    setError(null);
    try {
      await api.updatePortfolio(data);
      await fetchPortfolio(data.username);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to update portfolio");
    } finally {
      setIsLoadingPortfolio(false);
    }
  }

  async function runEvaluation(username: string) {
    setIsLoadingEvaluation(true);
    setError(null);
    setEvaluation(null);
    try {
      const result = await api.evaluatePortfolio(username);
      setEvaluation(result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Evaluation failed");
    } finally {
      setIsLoadingEvaluation(false);
    }
  }

  return {
    portfolio,
    evaluation,
    isLoadingPortfolio,
    isLoadingEvaluation,
    error,
    fetchPortfolio,
    addStock,
    runEvaluation,
  };
}

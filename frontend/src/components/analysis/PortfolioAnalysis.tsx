import { usePortfolio } from "../../hooks/usePortfolio";
import { AiAnalysis } from "./AiAnalysis";
import { MetricsTable } from "./MetricsTable";

interface PortfolioAnalysisProps {
  username: string;
}

export function PortfolioAnalysis({ username }: PortfolioAnalysisProps) {
  const { evaluation, isLoadingEvaluation, error, runEvaluation } = usePortfolio();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-100">Portfolio Analysis</h2>
        <p className="text-slate-400 text-sm mt-1">
          Fetches live market data via yfinance and runs an AI-powered analysis using Llama 3.3 70B.
          <span className="text-yellow-500 ml-1">Takes 20–30 seconds.</span>
        </p>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
      )}

      <div className="flex items-center gap-4">
        <button
          onClick={() => runEvaluation(username)}
          disabled={isLoadingEvaluation || !username.trim()}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
        >
          {isLoadingEvaluation && (
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          )}
          {isLoadingEvaluation ? "Analyzing..." : "Analyze My Portfolio"}
        </button>
        {isLoadingEvaluation && (
          <p className="text-slate-400 text-sm animate-pulse">
            Fetching live prices and running AI analysis... please wait.
          </p>
        )}
      </div>

      {!username.trim() && (
        <p className="text-yellow-500 text-sm">Enter your nickname in the Portfolio Manager tab first.</p>
      )}

      {evaluation && (
        <>
          <MetricsTable evaluation={evaluation} />
          <AiAnalysis content={evaluation.ai_analysis} />
        </>
      )}
    </div>
  );
}

import { useState } from "react";
import type { UpdatePortfolioRequest } from "../../types";

interface AddStockFormProps {
  username: string;
  onUsernameChange: (v: string) => void;
  onSubmit: (data: UpdatePortfolioRequest) => Promise<void>;
  isLoading: boolean;
}

export function AddStockForm({ username, onUsernameChange, onSubmit, isLoading }: AddStockFormProps) {
  const [ticker, setTicker] = useState("");
  const [units, setUnits] = useState("");
  const [avgCost, setAvgCost] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);
    await onSubmit({
      username,
      ticker: ticker.toUpperCase(),
      units: parseInt(units, 10),
      avg_cost: parseFloat(avgCost),
    });
    setTicker("");
    setUnits("");
    setAvgCost("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  }

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
      <h2 className="text-base font-semibold text-slate-100 mb-4">Add / Update Position</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <div className="col-span-2 sm:col-span-1">
          <label className="block text-xs text-slate-400 mb-1">Your Nickname</label>
          <input
            type="text"
            value={username}
            onChange={(e) => onUsernameChange(e.target.value)}
            placeholder="e.g. mohammed"
            required
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label className="block text-xs text-slate-400 mb-1">Ticker Symbol</label>
          <input
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase())}
            placeholder="e.g. AAPL"
            required
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Units (shares)</label>
          <input
            type="number"
            value={units}
            onChange={(e) => setUnits(e.target.value)}
            placeholder="100"
            min="0"
            required
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Avg Cost per Share (USD)</label>
          <input
            type="number"
            value={avgCost}
            onChange={(e) => setAvgCost(e.target.value)}
            placeholder="150.00"
            min="0"
            step="0.01"
            required
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="col-span-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={isLoading || !username.trim()}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
          >
            {isLoading && (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
            )}
            {isLoading ? "Saving..." : "Save Position"}
          </button>
          {success && <span className="text-green-400 text-sm">✓ Saved!</span>}
        </div>
      </form>
    </div>
  );
}

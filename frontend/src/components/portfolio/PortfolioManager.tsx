import { useEffect } from "react";
import { usePortfolio } from "../../hooks/usePortfolio";
import type { UpdatePortfolioRequest } from "../../types";
import { AddStockForm } from "./AddStockForm";
import { PortfolioTable } from "./PortfolioTable";

interface PortfolioManagerProps {
  username: string;
  onUsernameChange: (v: string) => void;
}

export function PortfolioManager({ username, onUsernameChange }: PortfolioManagerProps) {
  const { portfolio, isLoadingPortfolio, error, fetchPortfolio, addStock } = usePortfolio();

  useEffect(() => {
    if (username.trim()) fetchPortfolio(username);
  }, [username]);

  async function handleAdd(data: UpdatePortfolioRequest) {
    await addStock(data);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-100">Portfolio Manager</h2>
        <p className="text-slate-400 text-sm mt-1">Add or update your investment positions. Data is saved per user nickname.</p>
      </div>
      {error && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
      )}
      <AddStockForm
        username={username}
        onUsernameChange={onUsernameChange}
        onSubmit={handleAdd}
        isLoading={isLoadingPortfolio}
      />
      <PortfolioTable portfolio={portfolio} isLoading={isLoadingPortfolio} />
    </div>
  );
}

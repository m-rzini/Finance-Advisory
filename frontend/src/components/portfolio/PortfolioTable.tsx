import type { PortfolioDataResponse } from "../../types";

interface PortfolioTableProps {
  portfolio: PortfolioDataResponse | null;
  isLoading: boolean;
}

export function PortfolioTable({ portfolio, isLoading }: PortfolioTableProps) {
  const assets = portfolio ? Object.values(portfolio.assets) : [];

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
      <h2 className="text-base font-semibold text-slate-100 mb-4">Current Holdings</h2>
      {isLoading ? (
        <p className="text-slate-400 text-sm">Loading portfolio...</p>
      ) : assets.length === 0 ? (
        <p className="text-slate-500 text-sm italic">No positions yet. Add your first stock above.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left text-slate-400 font-medium py-2 pr-6">Ticker</th>
                <th className="text-right text-slate-400 font-medium py-2 pr-6">Units</th>
                <th className="text-right text-slate-400 font-medium py-2">Avg Cost (USD)</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr key={a.asset_name} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="py-3 pr-6 font-semibold text-slate-100">{a.asset_name}</td>
                  <td className="py-3 pr-6 text-right text-slate-300">{a.units.toLocaleString()}</td>
                  <td className="py-3 text-right text-slate-300">${a.avg_cost.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

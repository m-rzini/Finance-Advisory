import type { PortfolioEvaluationResponse } from "../../types";

interface MetricsTableProps {
  evaluation: PortfolioEvaluationResponse;
}

function fmt(v: number | null, prefix = "", suffix = "", decimals = 2): string {
  if (v === null || v === undefined) return "—";
  return `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
}

function fmtBig(v: number | null): string {
  if (v === null || v === undefined) return "—";
  if (v >= 1e12) return `$${(v / 1e12).toFixed(2)}T`;
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(2)}M`;
  return `$${v.toFixed(2)}`;
}

export function MetricsTable({ evaluation }: MetricsTableProps) {
  const { summary, metrics } = evaluation;

  return (
    <div className="space-y-4">
      {/* Portfolio summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Total Value</p>
          <p className="text-2xl font-bold text-slate-100">{fmt(summary.total_value, "$")}</p>
        </div>
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Total Gain / Loss</p>
          <p className={`text-2xl font-bold ${summary.total_gain_loss >= 0 ? "text-green-400" : "text-red-400"}`}>
            {summary.total_gain_loss >= 0 ? "+" : ""}{fmt(summary.total_gain_loss, "$")}
          </p>
        </div>
      </div>

      {/* Per-asset table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 overflow-x-auto">
        <h3 className="text-sm font-semibold text-slate-300 mb-4">Position Details</h3>
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 font-medium text-xs uppercase tracking-wide">
              <th className="text-left py-2 pr-4">Asset</th>
              <th className="text-right py-2 pr-4">Price</th>
              <th className="text-right py-2 pr-4">Value</th>
              <th className="text-right py-2 pr-4">Gain/Loss</th>
              <th className="text-right py-2 pr-4">P/E</th>
              <th className="text-right py-2 pr-4">EPS</th>
              <th className="text-right py-2 pr-4">Mkt Cap</th>
              <th className="text-right py-2">52W H/L</th>
            </tr>
          </thead>
          <tbody>
            {summary.assets.map((a) => {
              const m = metrics[a.asset_name];
              return (
                <tr key={a.asset_name} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                  <td className="py-3 pr-4 font-semibold text-slate-100">{a.asset_name}</td>
                  <td className="py-3 pr-4 text-right text-slate-300">{fmt(a.current_price, "$")}</td>
                  <td className="py-3 pr-4 text-right text-slate-300">{fmt(a.current_value, "$")}</td>
                  <td className={`py-3 pr-4 text-right font-medium ${a.gain_loss >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {a.gain_loss >= 0 ? "+" : ""}{fmt(a.gain_loss, "$")}
                  </td>
                  <td className="py-3 pr-4 text-right text-slate-300">{m ? fmt(m.pe_ratio, "", "x", 1) : "—"}</td>
                  <td className="py-3 pr-4 text-right text-slate-300">{m ? fmt(m.eps, "$") : "—"}</td>
                  <td className="py-3 pr-4 text-right text-slate-300">{m ? fmtBig(m.market_cap) : "—"}</td>
                  <td className="py-3 text-right text-slate-300 text-xs">
                    {m ? `${fmt(m.week_52_high, "$")} / ${fmt(m.week_52_low, "$")}` : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

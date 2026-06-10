import { useState } from "react";
import { Header } from "./components/layout/Header";
import { TabBar, type Tab } from "./components/layout/TabBar";
import { PortfolioManager } from "./components/portfolio/PortfolioManager";
import { PortfolioAnalysis } from "./components/analysis/PortfolioAnalysis";
import { TaxAdvisor } from "./components/tax/TaxAdvisor";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("portfolio");
  const [username, setUsername] = useState("");

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {activeTab === "portfolio" && (
          <PortfolioManager username={username} onUsernameChange={setUsername} />
        )}
        {activeTab === "analysis" && <PortfolioAnalysis username={username} />}
        {activeTab === "tax" && <TaxAdvisor />}
      </main>
      <footer className="border-t border-slate-800 py-4 text-center text-slate-600 text-xs">
        Robo Advisor · Powered by Llama 3.3 70B, LangChain, yfinance
      </footer>
    </div>
  );
}

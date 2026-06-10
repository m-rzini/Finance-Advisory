export function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 px-6 py-5">
      <div className="max-w-6xl mx-auto flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
          R
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Robo Advisor</h1>
          <p className="text-slate-400 text-xs">Portfolio & Tax Management · Powered by Llama 3.3 70B</p>
        </div>
      </div>
    </header>
  );
}

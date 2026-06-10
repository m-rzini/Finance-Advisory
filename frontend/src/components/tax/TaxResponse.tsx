import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface TaxResponseProps {
  answer: string | null;
  isLoading: boolean;
}

export function TaxResponse({ answer, isLoading }: TaxResponseProps) {
  if (isLoading) {
    return (
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
        <div className="flex items-center gap-3 text-slate-400">
          <svg className="animate-spin h-5 w-5 text-blue-400" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span className="text-sm animate-pulse">Searching the Fiscal Code of Germany and generating response... (10–20s)</span>
        </div>
      </div>
    );
  }

  if (!answer) return null;

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-xs">AI</div>
        <h3 className="text-sm font-semibold text-slate-300">Tax Law Response · Llama 3.3 70B + RAG</h3>
      </div>
      <div className="prose prose-sm prose-invert max-w-none prose-headings:text-slate-100 prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-slate-100">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
      </div>
    </div>
  );
}

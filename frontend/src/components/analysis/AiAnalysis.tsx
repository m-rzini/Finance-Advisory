import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface AiAnalysisProps {
  content: string;
}

export function AiAnalysis({ content }: AiAnalysisProps) {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center text-xs">AI</div>
        <h3 className="text-sm font-semibold text-slate-300">AI Portfolio Analysis · Llama 3.3 70B</h3>
      </div>
      <div className="prose prose-sm prose-invert max-w-none prose-headings:text-slate-100 prose-p:text-slate-300 prose-li:text-slate-300 prose-strong:text-slate-100">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      </div>
    </div>
  );
}

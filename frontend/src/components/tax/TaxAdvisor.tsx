import { useTax } from "../../hooks/useTax";
import { QueryInput } from "./QueryInput";
import { TaxResponse } from "./TaxResponse";

const EXAMPLE_QUERIES = [
  "What are the penalties for late tax payment in Germany?",
  "What is the statute of limitations for tax assessments?",
  "How can a taxpayer appeal against a tax assessment?",
];

export function TaxAdvisor() {
  const { answer, isLoading, error, submitQuery } = useTax();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-100">Tax Advisor</h2>
        <p className="text-slate-400 text-sm mt-1">
          Ask questions about German tax law. Powered by RAG (BM25 + FAISS) on the Fiscal Code of Germany, answered by Llama 3.3 70B.
        </p>
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 space-y-4">
        <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Example questions</p>
        <QueryInput onSubmit={submitQuery} isLoading={isLoading} exampleQueries={EXAMPLE_QUERIES} />
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>
      )}

      <TaxResponse answer={answer} isLoading={isLoading} />
    </div>
  );
}

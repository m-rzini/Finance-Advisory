import { useState } from "react";
import { consultTax } from "../api/client";

export function useTax() {
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submitQuery(query: string) {
    setIsLoading(true);
    setError(null);
    setAnswer(null);
    try {
      const result = await consultTax(query);
      setAnswer(result.answer);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Tax consultation failed");
    } finally {
      setIsLoading(false);
    }
  }

  return { answer, isLoading, error, submitQuery };
}

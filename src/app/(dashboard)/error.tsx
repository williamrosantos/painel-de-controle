"use client";

import { useEffect } from "react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[DashboardError]", error);
  }, [error]);

  return (
    <div className="flex h-full flex-1 flex-col items-center justify-center gap-4 p-6">
      <p className="text-sm font-medium text-ink">Algo deu errado ao carregar esta página.</p>
      <pre className="max-w-xl overflow-auto rounded-[6px] bg-gray-50 p-4 text-xs text-gray-600">
        {error.message}
        {error.digest ? `\ndigest: ${error.digest}` : ""}
      </pre>
      <button
        onClick={reset}
        className="rounded-[6px] bg-ink px-4 py-2 text-sm text-canvas"
      >
        Tentar novamente
      </button>
    </div>
  );
}

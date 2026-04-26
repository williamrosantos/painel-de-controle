import type { ProviderUsage } from "@/types";

interface OpenRouterKeyResponse {
  data: {
    label: string;
    usage: number;
    limit: number | null;
  };
}

export async function getOpenRouterUsage(): Promise<ProviderUsage> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY not configured");
  }

  const res = await fetch("https://openrouter.ai/api/v1/auth/key", {
    headers: { Authorization: `Bearer ${apiKey}` },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`OpenRouter API error: ${res.status}`);
  }

  const json: OpenRouterKeyResponse = await res.json();
  return {
    provider: "openrouter",
    label: "OpenRouter",
    usageUsd: json.data.usage,
    limitUsd: json.data.limit,
  };
}

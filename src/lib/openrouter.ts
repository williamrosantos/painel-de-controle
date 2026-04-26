import type { OpenRouterUsage } from "@/types";

interface OpenRouterKeyResponse {
  data: {
    label: string;
    usage: number;
    limit: number | null;
    is_free_tier: boolean;
  };
}

export async function getOpenRouterUsage(): Promise<OpenRouterUsage> {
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
    usageUsd: json.data.usage,
    limitUsd: json.data.limit,
    label: json.data.label,
  };
}

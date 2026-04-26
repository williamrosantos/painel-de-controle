import { sshExecOnProfile } from "./ssh";
import type { VpsProfile } from "./config";

export type Backend = "openclaw" | "hermes";

/** In-process cache — one SSH check per VPS per server restart. */
const _cache = new Map<number, Backend>();

/**
 * Detecta qual backend de agente está instalado na VPS.
 * Pode ser sobrescrito via VPS_N_BACKEND=openclaw|hermes; padrão: auto.
 */
export async function detectBackend(profile: VpsProfile): Promise<Backend> {
  if (profile.backend && profile.backend !== "auto") {
    return profile.backend as Backend;
  }

  if (_cache.has(profile.id)) return _cache.get(profile.id)!;

  const result = await sshExecOnProfile(
    "test -d /root/.openclaw && echo openclaw || echo hermes",
    profile,
  ).catch(() => "hermes");

  const backend: Backend = result.trim() === "openclaw" ? "openclaw" : "hermes";
  _cache.set(profile.id, backend);
  return backend;
}

/** Limpa o cache (útil em testes ou se o backend mudar em runtime). */
export function clearBackendCache() {
  _cache.clear();
}

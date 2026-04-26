"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Save, RefreshCw, Sparkles } from "lucide-react";
import type { Agent } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SoulEditorProps {
  agents: Agent[];
}

type SaveStatus = "idle" | "saving" | "saved" | "error";

export function SoulEditor({ agents }: SoulEditorProps) {
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id ?? "");
  const [content, setContent] = useState("");
  const [vpsName, setVpsName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const savedTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const loadSoul = useCallback(async (agentId: string) => {
    if (!agentId) return;
    setIsLoading(true);
    setSaveStatus("idle");
    setErrorMsg("");
    try {
      const res = await fetch(`/api/agents/${agentId}/soul`);
      if (res.ok) {
        const data = await res.json();
        setContent(data.content ?? "");
        setVpsName(data.vpsName ?? "");
      } else {
        setContent("");
        setErrorMsg("Não foi possível carregar o SOUL.md.");
        setSaveStatus("error");
      }
    } catch {
      setContent("");
      setErrorMsg("Erro de rede ao carregar o SOUL.md.");
      setSaveStatus("error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSoul(selectedAgentId);
  }, [selectedAgentId, loadSoul]);

  const handleSave = useCallback(async () => {
    if (!selectedAgentId || saveStatus === "saving") return;
    setSaveStatus("saving");
    setErrorMsg("");
    try {
      const res = await fetch(`/api/agents/${selectedAgentId}/soul`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (res.ok) {
        setSaveStatus("saved");
        if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
        savedTimerRef.current = setTimeout(() => setSaveStatus("idle"), 2500);
      } else {
        const data = await res.json();
        setErrorMsg(data.error ?? "Falha ao salvar.");
        setSaveStatus("error");
      }
    } catch {
      setErrorMsg("Erro de rede ao salvar.");
      setSaveStatus("error");
    }
  }, [selectedAgentId, content, saveStatus]);

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-[8px] shadow-[var(--shadow-card)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 bg-canvas px-4 py-3">
        <Sparkles size={14} className="shrink-0 text-gray-400" />
        <span className="text-sm text-gray-500">Agente:</span>
        <select
          value={selectedAgentId}
          onChange={(e) => setSelectedAgentId(e.target.value)}
          className="cursor-pointer rounded-[6px] bg-gray-50 px-3 py-1.5 text-sm text-ink shadow-[var(--shadow-border-light)] outline-none focus:shadow-[var(--shadow-focus)]"
        >
          {agents.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        {vpsName && (
          <span className="text-xs text-gray-400">
            via <span className="font-medium text-gray-500">{vpsName}</span>
          </span>
        )}

        <div className="ml-auto flex items-center gap-2">
          {saveStatus === "saved" && (
            <span className="text-xs text-green-600">Salvo.</span>
          )}
          {saveStatus === "error" && (
            <span className="max-w-[200px] truncate text-xs text-red-500">{errorMsg}</span>
          )}
          <Button
            variant="ghost"
            onClick={() => loadSoul(selectedAgentId)}
            disabled={isLoading}
            className="px-2 py-1.5"
            title="Recarregar"
          >
            <RefreshCw size={13} className={cn(isLoading && "animate-spin")} />
          </Button>
          <Button onClick={handleSave} disabled={isLoading || saveStatus === "saving"}>
            <Save size={13} className="mr-1.5" />
            {saveStatus === "saving" ? "Salvando…" : "Salvar"}
          </Button>
        </div>
      </div>

      {/* Panes */}
      <div className="flex flex-1 overflow-hidden">
        {/* Editor */}
        <div className="flex flex-1 flex-col border-r border-gray-100">
          <div className="border-b border-gray-50 bg-gray-50/50 px-4 py-1.5">
            <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
              Editor · SOUL.md
            </span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isLoading}
            spellCheck={false}
            placeholder={isLoading ? "Carregando…" : "SOUL.md vazio. Comece a escrever o prompt do agente…"}
            className="flex-1 resize-none bg-canvas p-4 font-mono text-xs leading-relaxed text-ink outline-none placeholder:text-gray-300 disabled:opacity-40"
          />
        </div>

        {/* Preview */}
        <div className="flex flex-1 flex-col">
          <div className="border-b border-gray-50 bg-gray-50/50 px-4 py-1.5">
            <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
              Preview
            </span>
          </div>
          <div
            className="flex-1 overflow-y-auto p-4"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
          />
        </div>
      </div>
    </div>
  );
}

// --- minimal markdown → HTML renderer ---

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inlineFmt(s: string): string {
  return escHtml(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, '<code class="rounded bg-gray-100 px-1 font-mono text-[11px]">$1</code>');
}

function renderMarkdown(md: string): string {
  if (!md.trim()) return '<p class="text-xs text-gray-300">Sem conteúdo ainda.</p>';

  const lines = md.split("\n");
  const out: string[] = [];
  let inCode = false;
  let inList = false;

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (inList) { out.push("</ul>"); inList = false; }
      if (inCode) {
        out.push("</code></pre>");
        inCode = false;
      } else {
        out.push(
          '<pre class="my-2 overflow-x-auto rounded bg-gray-50 px-3 py-2 font-mono text-[11px] leading-relaxed text-ink shadow-[var(--shadow-border-light)]"><code>',
        );
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      out.push(escHtml(line));
      continue;
    }

    if (line.startsWith("# ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h1 class="mb-1 mt-4 text-base font-bold text-ink">${inlineFmt(line.slice(2))}</h1>`);
    } else if (line.startsWith("## ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h2 class="mb-0.5 mt-3 text-sm font-semibold text-ink">${inlineFmt(line.slice(3))}</h2>`);
    } else if (line.startsWith("### ")) {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<h3 class="mb-0.5 mt-2 text-xs font-semibold uppercase tracking-wide text-gray-500">${inlineFmt(line.slice(4))}</h3>`);
    } else if (/^[-*] /.test(line)) {
      if (!inList) {
        out.push('<ul class="my-1 list-disc space-y-0.5 pl-5 text-xs leading-relaxed text-ink">');
        inList = true;
      }
      out.push(`<li>${inlineFmt(line.slice(2))}</li>`);
    } else if (line.trim() === "") {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push('<div class="my-2"></div>');
    } else {
      if (inList) { out.push("</ul>"); inList = false; }
      out.push(`<p class="text-xs leading-relaxed text-ink">${inlineFmt(line)}</p>`);
    }
  }

  if (inList) out.push("</ul>");
  if (inCode) out.push("</code></pre>");

  return out.join("");
}

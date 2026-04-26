"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Send } from "lucide-react";
import type { Agent, ChatMessage, Conversation } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
  agents: Agent[];
}

export function ChatWindow({ agents }: ChatWindowProps) {
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id ?? "");
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const conversationIdRef = useRef<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId);
  const messages = conversation?.messages ?? [];

  useEffect(() => {
    if (!conversationIdRef.current) {
      conversationIdRef.current = crypto.randomUUID();
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  function handleAgentChange(agentId: string) {
    setSelectedAgentId(agentId);
    setConversation(null);
    conversationIdRef.current = crypto.randomUUID();
  }

  const handleSend = useCallback(async () => {
    const msg = input.trim();
    if (!msg || isLoading || !selectedAgent) return;

    setInput("");
    setIsLoading(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const tempId = crypto.randomUUID();
    const tempUserMsg: ChatMessage = {
      id: tempId,
      role: "user",
      content: msg,
      timestamp: new Date().toISOString(),
    };
    setConversation((prev) => ({
      id: conversationIdRef.current,
      agentId: selectedAgent.id,
      agentName: selectedAgent.name,
      messages: [...(prev?.messages ?? []), tempUserMsg],
      createdAt: prev?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: selectedAgent.id,
          agentName: selectedAgent.name,
          message: msg,
          conversationId: conversationIdRef.current,
        }),
      });
      if (res.ok) {
        const data: Conversation = await res.json();
        setConversation(data);
      }
    } finally {
      setIsLoading(false);
      textareaRef.current?.focus();
    }
  }, [input, isLoading, selectedAgent]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  const statusColor =
    selectedAgent?.status === "online"
      ? "bg-green-500"
      : selectedAgent?.status === "idle"
        ? "bg-yellow-400"
        : "bg-gray-300";

  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-[8px] shadow-[var(--shadow-card)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 bg-canvas px-4 py-3">
        <span className="text-sm text-gray-500">Agente:</span>
        <select
          value={selectedAgentId}
          onChange={(e) => handleAgentChange(e.target.value)}
          className="cursor-pointer rounded-[6px] bg-gray-50 px-3 py-1.5 text-sm text-ink shadow-[var(--shadow-border-light)] outline-none focus:shadow-[var(--shadow-focus)]"
        >
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
        <span className={cn("h-2 w-2 rounded-full", statusColor)} />
        <span className="ml-auto text-xs text-gray-400">
          {messages.length > 0
            ? `${messages.length} mensagem${messages.length !== 1 ? "s" : ""}`
            : "Nova conversa"}
        </span>
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-ink text-xl font-semibold text-canvas">
              {selectedAgent?.avatarInitial ?? "?"}
            </div>
            <div>
              <p className="text-sm font-medium text-ink">{selectedAgent?.name}</p>
              <p className="mt-0.5 text-xs text-gray-400">
                {selectedAgent?.description || "Envie uma mensagem para começar."}
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              avatarInitial={selectedAgent?.avatarInitial ?? "?"}
            />
          ))
        )}

        {isLoading && (
          <div className="flex items-start gap-2">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-canvas">
              {selectedAgent?.avatarInitial ?? "?"}
            </div>
            <div className="flex items-center gap-1 rounded-[8px] bg-gray-50 px-3 py-2.5 shadow-[var(--shadow-border-light)]">
              <span
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
                style={{ animationDelay: "0ms" }}
              />
              <span
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-end gap-2 border-t border-gray-100 bg-canvas p-3">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Mensagem… (Enter para enviar, Shift+Enter para nova linha)"
          rows={1}
          disabled={isLoading}
          className="flex-1 resize-none rounded-[6px] bg-canvas px-3 py-2 text-sm text-ink shadow-[var(--shadow-border-light)] outline-none placeholder:text-gray-400 focus:shadow-[var(--shadow-focus)] disabled:opacity-50"
          style={{ maxHeight: "120px" }}
        />
        <Button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="shrink-0"
        >
          <Send size={13} className="mr-1.5" />
          Enviar
        </Button>
      </div>
    </div>
  );
}

function MessageBubble({
  message,
  avatarInitial,
}: {
  message: ChatMessage;
  avatarInitial: string;
}) {
  const isUser = message.role === "user";
  const time = new Date(message.timestamp).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={cn("flex items-end gap-2", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "mb-4 flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
          isUser ? "bg-gray-200 text-ink" : "bg-ink text-canvas",
        )}
      >
        {isUser ? "Eu" : avatarInitial}
      </div>
      <div
        className={cn(
          "max-w-[70%] rounded-[8px] px-3 py-2 text-sm",
          isUser
            ? "bg-ink text-canvas"
            : "bg-gray-50 text-ink shadow-[var(--shadow-border-light)]",
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        <p
          className={cn(
            "mt-1 text-right text-[10px]",
            isUser ? "text-gray-400" : "text-gray-400",
          )}
        >
          {time}
        </p>
      </div>
    </div>
  );
}

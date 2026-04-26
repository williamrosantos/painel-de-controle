import { getAgents } from "@/lib/vps/agents";
import { ChatWindow } from "@/components/chat/chat-window";

export default async function ChatPage() {
  const agents = await getAgents();

  return (
    <div className="flex h-full flex-1 flex-col gap-4 p-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-ink">Chat com Agentes</h1>
        <p className="text-sm text-gray-500">Converse diretamente com seus agentes.</p>
      </div>
      <ChatWindow agents={agents} />
    </div>
  );
}

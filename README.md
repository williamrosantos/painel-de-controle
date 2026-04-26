# Mission Control

Painel web unificado para gerenciar agentes de IA (Sentinela, Thor, PicoClaw e futuros). Desenvolvido localmente para rodar na VPS KingHost.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + TypeScript
- **Tailwind CSS v4** (tokens via `@theme` em `globals.css`, sem `tailwind.config.ts`)
- **next-auth v4** (Credentials provider, senha admin)
- **@dnd-kit/core + @dnd-kit/sortable** (Kanban drag-and-drop)
- **Geist** (fontes)

> **Next.js 16:** usa `src/proxy.ts` (não `middleware.ts`). Params de rotas dinâmicas são `Promise<{...}>` — sempre use `await params`.

## Setup local

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env.local
# Edite .env.local: defina ADMIN_PASSWORD e gere AUTH_SECRET
openssl rand -base64 32   # cole o resultado em AUTH_SECRET

# 3. Rodar
npm run dev
# → http://localhost:3000
```

Login: qualquer usuário + senha definida em `ADMIN_PASSWORD`.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `ADMIN_PASSWORD` | Sim | Senha do painel |
| `AUTH_SECRET` | Sim | Segredo NextAuth (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Sim | URL base (ex: `http://localhost:3000`) |
| `VPS_HOST` | Não | IP/hostname da VPS |
| `VPS_USER` | Não | Usuário SSH |
| `VPS_PASSWORD` | Não | Senha SSH |
| `VPS_PORT` | Não | Porta SSH (padrão: 22) |
| `VPS_OPENCLAW_DIR` | Não | Diretório dos agentes na VPS (padrão: `/opt/openclaw`) |
| `VPS_SSH_TIMEOUT` | Não | Timeout SSH em ms (padrão: 5000) |
| `OPENCLAW_DIR` | Não | Diretório local dos agentes (padrão: `./mock-data/openclaw`) |
| `OPENROUTER_API_KEY` | Não | Chave OpenRouter para dashboard de custos |

Sem `VPS_HOST`, o painel lê os dados de `mock-data/openclaw/` (fallback local).

## Estrutura de dados dos agentes

Cada agente é um arquivo JSON em `mock-data/openclaw/agents/<id>.json`:

```json
{
  "id": "sentinela",
  "name": "Sentinela",
  "status": "online",
  "lastActivity": "2026-04-26T10:00:00Z",
  "description": "Monitoramento e segurança",
  "tasks": [
    { "id": "t1", "title": "Monitorar logs da VPS", "status": "in_progress" },
    { "id": "t2", "title": "Verificar certificados SSL", "status": "done" }
  ]
}
```

Status de task: `"todo"` | `"in_progress"` | `"done"`

## API endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/agents` | Lista todos os agentes (JWT required) |
| `PATCH` | `/api/agents/[agentId]/tasks/[taskId]` | Atualiza status de uma task (JWT required) |
| `GET` | `/api/vps` | Métricas da VPS: CPU, RAM, disco (JWT required) |
| `GET` | `/api/openrouter` | Uso de créditos OpenRouter (JWT required) |

## Design system

Geist/Vercel: fundo branco (`#ffffff`), texto preto (`#171717`), shadow-as-border.
Ver `project_design.md` para referência completa de cores, tipografia e componentes.

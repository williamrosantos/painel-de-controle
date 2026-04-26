# 🗺️ Roadmap — Mission Control

Central de Agentes para gerenciar Sentinela, Thor, PicoClaw e futuros subagentes.

---

## ✅ Fase 1 — Fundação Local
> Concluída em 25/04/2026

- [x] Bootstrap Next.js 16 + TypeScript + Tailwind CSS v4
- [x] Design system Geist/Vercel (shadow-as-border, tipografia comprimida)
- [x] Layout autenticado: Sidebar + Topbar + AppShell
- [x] Dashboard com MetricCards e AgentList (dados mockados)
- [x] Página de Agentes, Escritório 3D (placeholder), Configurações
- [x] Login com senha via NextAuth (Credentials provider)
- [x] Proteção de rotas via `src/proxy.ts` (Next.js 16)
- [x] Variáveis de ambiente configuradas (`.env.local`)
- [x] Mock data local (`mock-data/openclaw/agents/`)

---

## 🔄 Fase 2 — Gestão & Interação com a VPS
> Em andamento

### 2.1 Auth completo ✅
> Concluído em 25/04/2026
- [x] Botão "Sair" funcional (`signOut` do NextAuth)
- [x] Sessão JWT persistente validada no `proxy.ts`
- [x] Redirect pós-login com `callbackUrl`

### 2.2 Ponte VPS → PC ✅
> Concluído em 25/04/2026
- [x] `lib/vps/ssh.ts` reescrito com pacote `ssh2` (auth por senha via `VPS_PASSWORD`)
- [x] `lib/vps/agents.ts` com 3 níveis de fallback: VPS → local → memória
- [x] GET `/api/agents` protegido por JWT

### 2.3 Dashboard de Custos & VPS ✅
> Concluído em 25/04/2026
- [x] Métricas de CPU/RAM/Disco via SSH (auth por senha, pacote `ssh2`)
- [x] Dashboard em 3 seções: Agentes / VPS / Custos IA
- [x] Custos IA por provider (OpenRouter) + card Total + Anthropic (link estático)
- [x] GET `/api/vps` e GET `/api/openrouter` protegidos por JWT
- [x] Fallback gracioso quando VPS ou API keys não configurados

### 2.4 Multi-VPS — Infraestrutura ✅ / Dashboard pendente
> Infraestrutura concluída em 26/04/2026
- [x] `lib/vps/config.ts` — `VpsProfile`, `getVpsProfiles()` (escaneia `VPS_1_*`, `VPS_2_*`…), `getVpsForAgent()`
- [x] `lib/vps/ssh.ts` — `sshExecOnProfile()` suporta auth por senha OU chave SSH (Oracle Cloud)
- [x] `lib/vps/agents.ts` — carrega de todos os perfis em paralelo
- [x] `lib/vps/chat.ts` — roteia mensagens para a VPS correta por agente
- [x] `.env.example` — vars `VPS_1_*` (KingHost/senha) e `VPS_2_*` (Oracle/chave SSH)
- [ ] Dashboard: card compacto por VPS (CPU + RAM + Disco) — pende segunda VPS ativa
- [ ] Multi-provider de custo IA: adapter em `lib/providers/<nome>.ts`

### 2.5 Kanban TaskFlow ✅
> Concluído em 26/04/2026
- [x] Tipos `TaskStatus` e `Task` em `src/types/index.ts`; `Agent` agora inclui `tasks: Task[]`
- [x] `lib/vps/agents.ts` normaliza tasks dos JSONs (agentId + agentName)
- [x] `lib/vps/tasks.ts` — `updateTaskStatus()` lê/escreve JSON local
- [x] PATCH `/api/agents/[agentId]/tasks/[taskId]` — persiste status (JWT protegido, `await params` conforme Next.js 16)
- [x] `@dnd-kit/core` + `@dnd-kit/sortable` para drag-and-drop
- [x] Kanban em `/dashboard/tasks`: 3 colunas (A fazer / Em andamento / Concluído)
- [x] Drag entre colunas → atualiza local + PATCH; reordenação dentro da coluna com `arrayMove`
- [x] Link "Tarefas" no sidebar (ícone `KanbanSquare`)

### 2.6 Web Chat Integrado ✅
> Concluído em 26/04/2026
- [x] Seletor de agente
- [x] Componente de chat em tempo real no painel
- [x] Roteamento multi-VPS: PicoClaw → VPS 2 (Oracle), Thor/Sentinela → VPS 1 (KingHost)
- [x] Integração com API do OpenClaw via `VPS_N_OPENCLAW_API_URL`
- [x] Histórico persistido em `{OPENCLAW_DIR}/conversations/`
- [x] Fallback mock quando VPS não configurada
- [x] Link "Chat" no sidebar (ícone `MessageSquare`)

### 2.7 Editor de "Almas" ✅
> Concluído em 26/04/2026
- [x] Tela para editar `SOUL.md` dos agentes via SSH
- [x] Leitura e escrita via SSH (`sshExecOnProfile`) com encode base64 para caracteres especiais
- [x] Preview Markdown em tempo real (renderer inline, sem dependências externas)
- [x] Caminhos corrigidos: Thor (`main`) → `workspace/SOUL.md`, Sentinela → `workspace/subagents/sentinela/SOUL.md`
- [x] Link "Almas" no sidebar (ícone `Sparkles`)

### 2.8 Dark Mode ✅
> Concluído em 26/04/2026
- [x] CSS custom properties sobrescritas em `.dark` — todos os tokens (`canvas`, `ink`, `gray-*`, sombras) adaptam automaticamente sem tocar nos componentes
- [x] `@custom-variant dark` no Tailwind v4 para suporte a `dark:` classes
- [x] `dark:` adicionado apenas nos badges com cores hard-coded (status online/idle/error)
- [x] `ThemeProvider` — persiste preferência em `localStorage`, padrão `dark`
- [x] Toggle Sun/Moon na Topbar
- [x] `class="dark"` + `suppressHydrationWarning` no `<html>` — sem flash

---

## 🏭 Fase 3 — Fábrica de Agentes
> Planejada

### 3.1 Agent Builder
- [ ] Formulário de criação: Nome, SOUL/prompt, Modelo de IA, Chave de API, Canal (Telegram)
- [ ] Seletor de modelo: Claude / Gemini / etc.

### 3.2 Deploy Automático
- [ ] Ao clicar "Deploy Agente":
  - [ ] Gerar e injetar configurações no `openclaw.json` da VPS
  - [ ] Criar pastas de workspace do novo agente na VPS
  - [ ] Rodar scripts de inicialização (agente sobe e conecta ao Telegram)

### 3.3 Gestão Multi-tenant
- [ ] Listagem de todos os agentes provisionados (clientes)
- [ ] Status, uso e custo por agente/cliente

---

## 🔧 Higiene Técnica (contínua)
- [ ] Vitest + Testing Library para `lib/` e componentes UI
- [ ] ESLint + Prettier estritos no CI
- [ ] GitHub Actions: `typecheck` + `build` em cada PR

## 🚀 Deploy na VPS ✅
> Concluído em 26/04/2026 — KingHost, sem Docker, Node.js 22 + PM2 + Nginx

- [x] `ecosystem.config.js` na raiz do projeto (app name, script, env vars)
- [x] `npm run build` na VPS + `pm2 start ecosystem.config.js`
- [x] `pm2 save` → persiste lista de processos
- [x] Reverse proxy Nginx (porta 80 → 3000) — sem TLS por ora (aguarda domínio)
- [x] Script de deploy: `git pull && npm run build && pm2 reload mission-control`
- [x] Fix: `serverExternalPackages: ["ssh2"]` (Turbopack)
- [x] Fix: `sshExecOnProfile` usa `child_process` para loopback (sshd bloqueia senha em 127.0.0.1)
- [x] Fix: `metrics.ts` migrado para `sshExecOnProfile` + `getVpsProfiles()`
- [x] Fix: `crypto.randomUUID` substituído por `uid()` (incompatível com SSR do Next.js)
- [ ] TLS — Certbot/Let's Encrypt (aguarda domínio apontado para o IP)
- [ ] `pm2 startup` → unit systemd para reinício no boot

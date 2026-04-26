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

### 2.1 Auth completo
- [ ] Botão "Sair" funcional (`signOut` do NextAuth)
- [ ] Sessão JWT persistente validada no `proxy.ts`
- [ ] Redirect pós-login com `callbackUrl`

### 2.2 Ponte VPS → PC ⭐ (desbloqueia tudo abaixo)
- [ ] Avaliar abordagem: SSH/SFTP (`ssh2-sftp-client`) vs. daemon HTTP na VPS
- [ ] Implementar `lib/openclaw.ts` com adapter trocável (local hoje, remoto amanhã)
- [ ] Ler arquivos reais dos agentes a partir do `OPENCLAW_DIR` da VPS

### 2.3 Kanban TaskFlow
- [ ] Tipo `Task` com origem (`agent: "sentinela" | "thor" | "picoclaw"`)
- [ ] UI Kanban 3 colunas: **A Fazer → Em Andamento → Concluído**
- [ ] Cards com identificação do agente responsável
- [ ] Drag-and-drop com `@dnd-kit/core`
- [ ] Fonte de dados: `tasks.json` via `OPENCLAW_DIR`

### 2.4 Dashboard de Custos & VPS
- [ ] Métricas de CPU/RAM da VPS KingHost
- [ ] Gastos de tokens por agente (via OpenRouter API)
- [ ] Gráficos de uso ao longo do tempo

### 2.5 Web Chat Integrado
- [ ] Seletor de agente (Thor / Sentinela / PicoClaw)
- [ ] Componente de chat em tempo real no painel
- [ ] Integração com API do OpenClaw na VPS

### 2.6 Editor de "Almas"
- [ ] Tela para editar `SOUL.md` e arquivos de configuração dos agentes
- [ ] Leitura e escrita via SFTP/SSH ou API na VPS
- [ ] Preview do prompt em tempo real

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

## 🚀 Deploy na VPS (Fase 2 → 3)
- [ ] Dockerfile multi-stage para o Next.js
- [ ] `docker-compose.yml` junto ao OpenClaw na VPS
- [ ] Reverse proxy Caddy ou Nginx com TLS

# 🛠️ Plano de Construção — Fase 1: A Fundação Local

**Projeto:** Mission Control (Central de Agentes)
**Stack:** Next.js 14+ (App Router) · React 18 · TypeScript · Tailwind CSS
**Base inspiracional:** TenacitOS (`https://github.com/carlosazaustre/tenacitOS`)
**Design System:** Geist / Vercel-inspired (ver `project_design.md`)
**Objetivo desta fase:** Ter o esqueleto do painel rodando localmente em `http://localhost:3000`, com layout autenticado, dashboard básico e variáveis de ambiente preparadas para a integração futura com a VPS.

---

## 1. Estrutura de Pastas

A estrutura abaixo segue as convenções do **App Router** do Next.js 14+ com `src/`, isolando UI, lógica de domínio, integrações e configurações. Foi pensada para crescer nas Fases 2 e 3 sem refatoração estrutural.

```
painel-de-controle/
├── public/
│   ├── fonts/                    # Geist Sans + Geist Mono (woff2)
│   └── icons/                    # Ícones e logos dos agentes (Sentinela, Thor, PicoClaw)
│
├── src/
│   ├── app/                      # App Router (rotas + layouts)
│   │   ├── layout.tsx            # Root layout (fontes, providers globais)
│   │   ├── page.tsx              # Landing → redireciona p/ /login ou /dashboard
│   │   ├── globals.css           # Tailwind base + tokens Geist
│   │   ├── (auth)/               # Grupo de rotas públicas
│   │   │   └── login/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/          # Grupo de rotas autenticadas
│   │   │   ├── layout.tsx        # Sidebar + Topbar
│   │   │   ├── page.tsx          # /dashboard (visão geral)
│   │   │   ├── agents/
│   │   │   │   └── page.tsx      # Listagem de agentes
│   │   │   └── office/
│   │   │       └── page.tsx      # Escritório 3D (placeholder na Fase 1)
│   │   └── api/
│   │       └── auth/
│   │           └── [...nextauth]/route.ts   # NextAuth (login c/ senha admin)
│   │
│   ├── components/               # Componentes React reutilizáveis
│   │   ├── ui/                   # Primitivos (Button, Card, Input, Badge…)
│   │   ├── layout/               # Sidebar, Topbar, Shell
│   │   ├── dashboard/            # Widgets do dashboard
│   │   ├── agents/               # Cards de agente, status pill
│   │   └── office3d/             # Cena Three.js (stub na Fase 1)
│   │
│   ├── lib/                      # Lógica não-UI
│   │   ├── auth.ts               # Config NextAuth + sessões
│   │   ├── env.ts                # Validação de env vars (zod)
│   │   ├── openclaw.ts           # Reader de OPENCLAW_DIR (stub local Fase 1)
│   │   ├── agents.ts             # Tipos + adapters de agentes
│   │   └── utils.ts              # cn(), formatters, helpers
│   │
│   ├── hooks/                    # React hooks customizados
│   │   └── use-agents.ts
│   │
│   ├── styles/                   # Tokens, temas adicionais
│   │   └── tokens.css            # Variáveis CSS Geist (cores, sombras)
│   │
│   ├── types/                    # Types globais
│   │   └── index.ts
│   │
│   └── middleware.ts             # Proteção de rotas autenticadas
│
├── .env.example                  # Template de variáveis
├── .env.local                    # Variáveis locais (gitignored)
├── .gitignore
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

**Princípios:**
- **`src/`** para separar código-fonte de configs raiz.
- **Route groups** (`(auth)`, `(dashboard)`) para layouts diferentes sem afetar URL.
- **`components/ui`** isola primitivos do design system (reutilizáveis em qualquer rota).
- **`lib/`** concentra tudo que não é JSX — facilita testes e troca de implementações (ex.: `openclaw.ts` local hoje, SFTP/SSH amanhã).

---

## 2. Componentes Essenciais (Fase 1)

Componentes mínimos para o esqueleto funcionar. Todos seguindo o **Geist/Vercel design** descrito em `project_design.md`: shadow-as-border, fundo branco, texto `#171717`, espaçamento generoso.

### 2.1 Primitivos UI (`src/components/ui/`)
| Componente | Arquivo | Propósito |
|---|---|---|
| `Button` | `button.tsx` | Variantes: `primary` (dark `#171717`), `ghost` (white + shadow-border), `pill`. Radius 6px. |
| `Card` | `card.tsx` | Multi-layer shadow stack (`0px 0px 0px 1px rgba(0,0,0,0.08)` + ambient + inner `#fafafa`). |
| `Input` | `input.tsx` | Shadow-border, focus ring azul `hsla(212,100%,48%,1)`. |
| `Badge` | `badge.tsx` | Pill 9999px, fundo `#ebf5ff`, texto `#0068d6`. Variantes p/ status do agente. |
| `Label` | `label.tsx` | Geist 14px weight 500. |
| `Separator` | `separator.tsx` | Linha 1px `#ebebeb`. |
| `Avatar` | `avatar.tsx` | Circle 50%, fallback com inicial do agente. |

### 2.2 Layout (`src/components/layout/`)
| Componente | Propósito |
|---|---|
| `AppShell` | Wrapper que combina Sidebar + Topbar + `<main>` (usado em `(dashboard)/layout.tsx`). |
| `Sidebar` | Nav vertical fixa com itens: **Visão Geral**, **Agentes**, **Escritório 3D**, **Configurações**. Logo Mission Control no topo. |
| `Topbar` | Barra superior com: nome do usuário, status global da VPS (placeholder), botão logout. |
| `NavLink` | Item de nav com estado ativo (weight 600 + leve tinta). |

### 2.3 Domínio (`src/components/dashboard/` e `agents/`)
| Componente | Propósito |
|---|---|
| `DashboardHeader` | Display 48px Geist, letter-spacing -2.4px, saudação ("Bem-vindo, William"). |
| `MetricCard` | Card com número grande (48px) + label. Reutilizável para "Agentes Online", "Tarefas Pendentes", etc. (mockados na Fase 1). |
| `AgentStatusCard` | Card individual de agente (Sentinela/Thor/PicoClaw): avatar, nome, badge de status, última atividade. |
| `AgentList` | Grid responsivo (3→2→1 col) de `AgentStatusCard`. |
| `Office3DPlaceholder` | Stub com mensagem "Escritório 3D em construção" — será preenchido depois com Three.js / React Three Fiber. |

### 2.4 Auth (`src/components/`)
| Componente | Propósito |
|---|---|
| `LoginForm` | Form com campo de senha (`ADMIN_PASSWORD`), botão dark primário. |
| `AuthGuard` | (Opcional) HOC client-side; segurança real fica no `middleware.ts`. |

---

## 3. Configuração Inicial

Passos sequenciais para subir o ambiente local **do zero** (já que o diretório atual contém apenas os documentos `PRD.md` e `project_design.md`).

### 3.1 Bootstrap do Next.js
```bash
# Na raiz d:/projetos/painel-de-controle
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --eslint
```
> Quando o CLI perguntar sobre Turbopack, escolha conforme preferência (recomendado: **sim** para dev mais rápido).

### 3.2 Dependências essenciais
```bash
npm install next-auth zod clsx tailwind-merge lucide-react
npm install -D @types/node prettier prettier-plugin-tailwindcss
```
- **next-auth**: login com senha admin (Credentials provider).
- **zod**: validar `process.env` em `lib/env.ts`.
- **clsx + tailwind-merge**: helper `cn()` para classes condicionais.
- **lucide-react**: ícones (sidebar, status).

### 3.3 Tailwind: tokens Geist

Edite `tailwind.config.ts` para registrar a paleta e sombras do design system:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",                  // Vercel Black
        canvas: "#ffffff",
        gray: {
          50: "#fafafa",
          100: "#ebebeb",
          400: "#808080",
          500: "#666666",
          600: "#4d4d4d",
          900: "#171717",
        },
        ship: "#ff5b4f",
        preview: "#de1d8d",
        develop: "#0a72ef",
        link: "#0072f5",
        focus: "hsla(212, 100%, 48%, 1)",
        badge: { bg: "#ebf5ff", text: "#0068d6" },
      },
      fontFamily: {
        sans: ["Geist", "Arial", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        display: "-0.06em",   // ~ -2.88px @ 48px
        heading: "-0.04em",   // ~ -1.28px @ 32px
        card: "-0.04em",      // ~ -0.96px @ 24px
      },
      boxShadow: {
        border: "0 0 0 1px rgba(0,0,0,0.08)",
        "border-light": "0 0 0 1px rgb(235,235,235)",
        card: "0 0 0 1px rgba(0,0,0,0.08), 0 2px 2px rgba(0,0,0,0.04), 0 8px 8px -8px rgba(0,0,0,0.04), inset 0 0 0 1px #fafafa",
        focus: "0 0 0 2px hsla(212,100%,48%,1)",
      },
      borderRadius: {
        card: "8px",
        image: "12px",
        pill: "9999px",
      },
    },
  },
  plugins: [],
};

export default config;
```

### 3.4 Fontes Geist

Use `next/font` (Geist é distribuída oficialmente pela Vercel):
```bash
npm install geist
```
Importe em `app/layout.tsx` (ver seção 4).

### 3.5 Variáveis de ambiente

Crie `.env.example` (versionado) — template que serve de documentação:

```dotenv
# === Auth (local) ===
ADMIN_PASSWORD="troque-isto-em-producao"
AUTH_SECRET="gere-com-openssl-rand-base64-32"
NEXTAUTH_URL="http://localhost:3000"

# === OpenClaw (leitura de arquivos dos agentes) ===
# Na VPS final será /root/.openclaw — em desenvolvimento aponte para um caminho
# local que você possa popular com arquivos de teste, ou deixe vazio.
OPENCLAW_DIR="./mock-data/openclaw"

# === Integrações futuras (Fase 2+) ===
# OPENROUTER_API_KEY=""
# VPS_SSH_HOST=""
# VPS_SSH_USER=""
```

Copie para `.env.local` (gitignored) e gere os segredos:
```bash
cp .env.example .env.local
# Gere AUTH_SECRET (Linux/Mac/Git Bash):
openssl rand -base64 32
# No Windows PowerShell, alternativamente:
#   [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Max 256 }))
```

Edite `.env.local` colando o valor gerado em `AUTH_SECRET` e definindo um `ADMIN_PASSWORD` forte.

### 3.6 Validação de env (`src/lib/env.ts`)
```ts
import { z } from "zod";

const schema = z.object({
  ADMIN_PASSWORD: z.string().min(8),
  AUTH_SECRET: z.string().min(16),
  NEXTAUTH_URL: z.string().url(),
  OPENCLAW_DIR: z.string().default("./mock-data/openclaw"),
});

export const env = schema.parse({
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
  AUTH_SECRET: process.env.AUTH_SECRET,
  NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  OPENCLAW_DIR: process.env.OPENCLAW_DIR,
});
```
> Falha cedo: se uma var faltar, o build quebra com mensagem clara.

### 3.7 Mock data local
```bash
mkdir -p mock-data/openclaw/agents
```
Popule com 2–3 JSONs de exemplo (ex.: `agents/sentinela.json`, `agents/thor.json`) para o `lib/openclaw.ts` ler durante o desenvolvimento, sem depender da VPS.

### 3.8 Execução
```bash
npm run dev
# → http://localhost:3000
```

---

## 4. Primeiros Arquivos de Código

Conteúdo inicial pronto para colar. Renderizam o esqueleto autenticável do dashboard com tipografia/cores do design system.

### 4.1 `src/app/layout.tsx` — Root Layout
```tsx
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mission Control",
  description: "Central de Agentes — Sentinela, Thor, PicoClaw e além.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-canvas text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
```

### 4.2 `src/app/globals.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --font-sans: var(--font-geist-sans);
    --font-mono: var(--font-geist-mono);
  }

  html {
    font-feature-settings: "liga";
  }

  body {
    -webkit-font-smoothing: antialiased;
  }

  ::selection {
    background-color: hsla(0, 0%, 95%, 1);
    color: #171717;
  }
}
```

### 4.3 `src/app/page.tsx` — Landing (redirect)
```tsx
import { redirect } from "next/navigation";

export default function Home() {
  // Fase 1: sem sessão real ainda, manda direto pro dashboard.
  // Quando o NextAuth estiver ativo, isto vira: hasSession ? /dashboard : /login.
  redirect("/dashboard");
}
```

### 4.4 `src/app/(dashboard)/layout.tsx` — Shell autenticado
```tsx
import { AppShell } from "@/components/layout/app-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
```

### 4.5 `src/app/(dashboard)/page.tsx` — Visão Geral
```tsx
import { MetricCard } from "@/components/dashboard/metric-card";
import { AgentList } from "@/components/agents/agent-list";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-12">
        <h1 className="font-sans text-5xl font-semibold leading-none tracking-display text-ink">
          Mission Control
        </h1>
        <p className="mt-4 text-lg font-normal text-gray-600">
          Central unificada para Sentinela, Thor, PicoClaw e os próximos agentes.
        </p>
      </header>

      <section className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        <MetricCard label="Agentes ativos" value="3" />
        <MetricCard label="Tarefas em andamento" value="12" />
        <MetricCard label="Uso CPU VPS" value="—" hint="Conectar na Fase 2" />
      </section>

      <section>
        <h2 className="mb-6 font-sans text-2xl font-semibold tracking-card text-ink">
          Agentes
        </h2>
        <AgentList />
      </section>
    </div>
  );
}
```

### 4.6 `src/components/layout/app-shell.tsx` (esqueleto)
```tsx
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
```

### 4.7 `src/components/ui/card.tsx`
```tsx
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-card bg-canvas p-6 shadow-card",
        className,
      )}
      {...props}
    />
  );
}
```

### 4.8 `src/components/dashboard/metric-card.tsx`
```tsx
import { Card } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Card>
      <div className="font-mono text-xs uppercase tracking-wide text-gray-500">
        {label}
      </div>
      <div className="mt-3 font-sans text-5xl font-semibold tracking-display text-ink">
        {value}
      </div>
      {hint && <div className="mt-2 text-sm text-gray-600">{hint}</div>}
    </Card>
  );
}
```

### 4.9 `src/lib/utils.ts`
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

> **Critério de pronto desta fase:** `npm run dev` renderiza `/dashboard` com o título grande, três `MetricCard`s e o grid de agentes mockados — tudo com a tipografia Geist e o sombreado de borda Vercel.

---

## 5. Próximos Passos (após a Fase 1)

Concluída a fundação local, a próxima onda de trabalho transita do **esqueleto** para a **interação real** com a VPS. Em ordem sugerida:

### 5.1 Auth real e proteção de rotas
- Implementar `src/app/api/auth/[...nextauth]/route.ts` com Credentials provider validando contra `ADMIN_PASSWORD`.
- Criar `src/middleware.ts` redirecionando rotas `(dashboard)/*` para `/login` quando sem sessão.
- Página `/login` com `LoginForm`.

### 5.2 Ponte VPS → PC (leitura remota do `OPENCLAW_DIR`)
- Avaliar duas opções: **(a)** túnel SSH/SFTP a partir do Next.js (server-side, via `ssh2-sftp-client`); **(b)** pequeno daemon HTTP na VPS expondo os arquivos com auth.
- Implementar `lib/openclaw.ts` com adapter trocável (local FS hoje, SFTP amanhã).

### 5.3 Início da Fase 2 — Kanban Agregado (TaskFlow)
- Modelar o tipo `Task` agregando origem (`agent: "sentinela" | "thor" | "picoclaw"`).
- UI Kanban (3 colunas) com drag-and-drop (`@dnd-kit/core`).
- Primeira fonte de dados: `tasks.json` lido via `OPENCLAW_DIR`.

### 5.4 Escritório 3D (visualização)
- Adicionar `@react-three/fiber` + `@react-three/drei`.
- Cena base com 3 "estações" representando os agentes; ainda sem interação.

### 5.5 Higiene contínua
- Configurar Prettier + ESLint estritos.
- Adicionar Vitest + Testing Library para `lib/` e componentes UI.
- Pipeline de CI mínimo (GitHub Actions: `typecheck` + `build`).
- README com instruções de setup e troubleshooting.

### 5.6 Preparação para deploy na VPS (Fase 2 → 3)
- Dockerfile multi-stage para o Next.js.
- `docker-compose.yml` na VPS junto ao OpenClaw.
- Reverse proxy (Caddy ou Nginx) com TLS para o domínio do painel.

---

**Resumo da Fase 1 em uma frase:** clonar a base, configurar tipografia/cores Geist, subir o shell autenticado vazio com mocks dos agentes — sem nenhuma dependência viva da VPS ainda.

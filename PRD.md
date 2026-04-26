# 🚀 PRD: Mission Control (Central de Agentes)

**Visão Geral:** Um painel web unificado, seguro e de alta performance, para gerenciar o Sentinela, o Thor, o PicoClaw da esposa e os futuros subagentes da empresa. Será desenvolvido localmente com Claude Code e depois (em uma fase futura) subido para a VPS.

**Base do Projeto:** TenacitOS (`https://github.com/carlosazaustre/tenacitOS`)

## 🏗️ Fase 1: A Fundação Local (O que já vem "quase" pronto)
*Objetivo: Configurar o ambiente de desenvolvimento local e ter a estrutura básica do painel funcionando no seu PC.*

-   **Clone Local:** Clonar o repositório do TenacitOS (`https://github.com/carlosazaustre/tenacitOS`) para uma pasta no seu computador.
-   **Configuração Local:**
    -   Instalar dependências (`npm install`).
    -   Copiar `.env.example` para `.env.local`.
    -   Gerar e configurar `ADMIN_PASSWORD` e `AUTH_SECRET` (para testes locais).
    -   Apontar `OPENCLAW_DIR` para onde o OpenClaw estaria na VPS (`/root/.openclaw`), pois o Mission Control vai tentar ler esses arquivos. (A gente vai resolver a leitura remota dos meus arquivos da VPS para o seu PC em um próximo passo).
-   **Execução Local:** Iniciar o painel em modo de desenvolvimento (`npm run dev`) no seu PC.
-   **Recursos Iniciais do TenacitOS:**
    -   Segurança (login com senha).
    -   Esqueleto do Dashboard (para personalização).
    -   Escritório 3D (para visualização dos agentes, mesmo que ainda não interativos).

## 📋 Fase 2: Gestão & Interação (O que vamos construir com Claude Code)
*Objetivo: Tirar você do Telegram para a gestão do dia a dia, integrando os dados da VPS.*

-   **O Kanban Agregado (TaskFlow):**
    -   Criar uma interface visual de cards (A Fazer > Em Andamento > Concluído).
    -   Essa interface deve agregar e exibir tarefas de **todos os agentes** (Sentinela, PicoClaw da esposa, Thor, etc.).
    -   Cada card deve ter a identificação do agente responsável.
    -   **Integração:** Inicialmente, pode ler arquivos de `tasks.json` ou similar, com planos para futura integração com um Supabase ou com a API dos agentes rodando na VPS.
-   **Dashboard de Custos & VPS:**
    -   Integrar gráficos e métricas que mostrem o uso de CPU/RAM da sua VPS da KingHost.
    -   Exibir os gastos reais de tokens das conversas dos agentes (puxando os dados do OpenRouter ou de scripts de coleta da VPS).
-   **Web Chat Integrado:**
    -   Adicionar um componente de chat dentro do dashboard.
    -   Permitir que você selecione um agente (Thor, Sentinela, PicoClaw) e converse com ele diretamente pelo painel.
    -   **Integração:** Este chat precisará se comunicar com os agentes rodando na VPS (via API do OpenClaw).
-   **Editor de "Almas" (SOUL/AGENTS.md):**
    -   Uma tela gráfica para você editar o `SOUL.md` da agência da sua esposa (e outros arquivos de configuração de agentes).
    -   **Integração:** Este editor precisará ler e escrever nos arquivos que estão na VPS (via SFTP/SSH ou API).

## 🏭 Fase 3: A Fábrica de Agentes (O "Pulo do Gato")
*Objetivo: Escalar a venda de agentes para clientes com zero esforço técnico, provisionando-os diretamente do painel.*

-   **Agent Builder (Novo Menu):**
    -   Criar um formulário simples no painel para criar novos agentes, com campos como:
        -   *Nome do Agente:* (ex: Clínica XPTO)
        -   *Identidade/SOUL:* (Campo de texto para o prompt base do marketing)
        -   *Modelo de IA:* (Seleção: Claude / Gemini / etc.)
        -   *Chave de API:* (Campo para a chave do cliente, ex: OpenRouter)
        -   *Canal de Conexão:* (Ex: Token do Telegram)
-   **A Mágica da Criação:**
-   Ao clicar em "Deploy Agente", o Painel vai:
        -   Gerar e injetar as configurações no `openclaw.json` na VPS.
        -   Criar as pastas de workspace necessárias para o novo agente na VPS.
        -   Rodar os scripts de inicialização para o novo agente subir e se conectar ao Telegram.

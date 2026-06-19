<div align="center">

# 🛡️ Assistente da Ordem DeMolay

**Um atendente virtual com IA que tira dúvidas de pais, responsáveis e interessados sobre a Ordem DeMolay — com acolhimento, clareza e honestidade.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Claude](https://img.shields.io/badge/Claude-Anthropic-D97757?logo=anthropic&logoColor=white)](https://www.anthropic.com)
[![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

</div>

---

```
┌──────────────────────────────────────────────┐
│  🛡️  Assistente da Ordem DeMolay              │
│      Dúvidas de pais e responsáveis           │
├──────────────────────────────────────────────┤
│                                                │
│   🛡️  Olá! 👋 Sou o assistente da Ordem       │
│       DeMolay. Pode perguntar à vontade.      │
│                                                │
│                  É um ambiente seguro?  Você  │
│                                                │
│   🛡️  Sim. As atividades são supervisionadas │
│       por adultos qualificados...        ▌    │
│                                                │
│   [O que é?] [Que idade?] [Quanto custa?]     │
├──────────────────────────────────────────────┤
│  Escreva sua pergunta...               [ ➤ ]  │
└──────────────────────────────────────────────┘
```

## ✨ Destaques

- 💬 **Respostas em streaming** — o texto aparece palavra por palavra, igual gente digitando.
- 🔒 **Chave da API protegida** — a `ANTHROPIC_API_KEY` fica **só no servidor**, nunca no navegador.
- 🧪 **Modo demonstração** — roda e testa a conversa **sem chave nenhuma**.
- 🎨 **Identidade visual da Ordem** — cores, emblema e tipografia próprios.
- 🧱 **Código organizado** — componentes pequenos, hook de estado e service isolado.
- ☁️ **Deploy em 1 clique** — pronto para a Vercel, frontend + backend juntos.

## 🔒 Por que existe um backend?

A versão anterior chamava `api.anthropic.com` **direto do navegador**. Isso é
inseguro: qualquer pessoa que abrisse o site veria (e roubaria) a chave da API.
Agora o navegador conversa só com `/api/chat`, e a chave fica protegida no servidor.

```
  Navegador  ──POST /api/chat──▶  Função serverless  ──🔑──▶  API da Claude
   (React)                          (api/chat.js)              (Anthropic)
```

## 🧰 Stack

| Camada      | Tecnologia                                  |
| ----------- | ------------------------------------------- |
| Frontend    | React 18 + Vite 6                           |
| Backend     | Função serverless (Vercel) + SDK da Anthropic |
| IA          | Claude (`claude-sonnet-4-6` por padrão)     |
| Streaming   | Server-Sent Events (SSE)                     |

## 📁 Estrutura

```
api/
  chat.js                 Função serverless: valida o histórico e faz streaming da Claude
  _lib/prompt.js          Prompt de sistema (só no servidor)
src/
  config/demolay.js       Marca, saudação e perguntas rápidas
  services/chatService.js  Adapter: fala com /api/chat e lê o stream (SSE)
  hooks/useChat.js        Facade: todo o estado da conversa em um só lugar
  components/             UI dividida em peças pequenas e reutilizáveis
  styles/theme.css        Tema visual (cores da Ordem)
  App.jsx · main.jsx      Montagem e ponto de entrada
vite.config.js            Serve /api/chat também no `npm run dev`
```

### 🧩 Padrões de projeto

- **Adapter** (`chatService`) — isola o app dos detalhes de rede e do formato de streaming. Trocar de backend mexe só nesse arquivo.
- **Facade / Custom Hook** (`useChat`) — concentra mensagens, carregamento e erro; os componentes só consomem o que precisam.
- **Composição de componentes** — o arquivo único virou peças com responsabilidade única (`ChatHeader`, `MessageList`, `Composer`, ...).
- **Módulo de configuração** — conteúdo e marca separados da lógica.

## 🚀 Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. (Opcional) Configure a chave da API
cp .env.example .env        # edite e cole sua ANTHROPIC_API_KEY

# 3. Rode
npm run dev                 # http://localhost:5173
```

O próprio `npm run dev` já serve o `/api/chat`, então a conversa funciona de ponta a ponta:

| Situação                          | Comportamento                                  |
| --------------------------------- | ---------------------------------------------- |
| **Com** `ANTHROPIC_API_KEY`       | Respostas reais da Claude 🤖                    |
| **Sem** a chave                   | Modo demonstração (streaming falso) 🧪          |

> Quer validar o ambiente serverless igual ao de produção? `npm i -g vercel && vercel dev`. Para o dia a dia, `npm run dev` basta.

## ☁️ Deploy (Vercel)

1. Suba o repositório no GitHub e importe em [vercel.com](https://vercel.com).
2. Em **Settings → Environment Variables**, adicione `ANTHROPIC_API_KEY` (e, se quiser, `CLAUDE_MODEL`).
3. Deploy. A Vercel detecta o Vite e publica as funções de `api/` sozinha.

## ⚙️ Variáveis de ambiente

| Variável            | Obrigatória | Padrão              | Descrição                                                    |
| ------------------- | ----------- | ------------------- | ------------------------------------------------------------ |
| `ANTHROPIC_API_KEY` | Sim*        | —                   | Chave da API da Claude (*sem ela, roda em modo demonstração) |
| `CLAUDE_MODEL`      | Não         | `claude-sonnet-4-6` | Modelo. Para respostas mais sofisticadas, use `claude-opus-4-8`. |

## 🤝 Contato oficial da Ordem

🌐 [demolay.org.br](https://www.demolay.org.br/) · ✉️ scdb@demolaybrasil.org.br · ☎️ (61) 3562-5746

---

<div align="center">

*Respostas geradas por IA com base em informações públicas da Ordem DeMolay.<br>Para dados do capítulo da sua cidade, consulte sempre o site oficial.*

**Feito com ❤️ e ☕**

</div>
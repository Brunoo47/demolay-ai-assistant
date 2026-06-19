# Assistente da Ordem DeMolay 🛡️

Chatbot de IA que tira dúvidas de **pais, responsáveis e interessados** sobre a
Ordem DeMolay no Brasil. Frontend em **React + Vite**, respostas em tempo real
(streaming) pela **API da Claude (Anthropic)**, com a chave protegida em um
**backend serverless**.

## ⚠️ Por que existe um backend?

A versão anterior chamava `api.anthropic.com` direto do navegador. Isso é
inseguro: qualquer pessoa que abrisse o site veria (e roubaria) a chave da API.
Agora o navegador conversa só com `/api/chat`, e **a chave fica apenas no
servidor**, nunca no código que vai pro cliente.

```
Navegador ──POST /api/chat──▶ Função serverless ──(chave)──▶ API da Claude
   (React)                       (api/chat.js)                 (Anthropic)
```

## Arquitetura

```
api/
  chat.js              Função serverless: valida o histórico e faz streaming da Claude
  _lib/prompt.js       Prompt de sistema (só no servidor)
src/
  config/demolay.js    Marca, saudação e perguntas rápidas (conteúdo do cliente)
  services/chatService.js  Adapter: fala com /api/chat e lê o stream (SSE)
  hooks/useChat.js     Facade: todo o estado da conversa em um só lugar
  components/          UI dividida em peças pequenas e reutilizáveis
  styles/theme.css     Tema visual (cores da Ordem)
  App.jsx              Monta a tela
  main.jsx             Ponto de entrada
```

**Padrões de projeto usados:**

- **Adapter** (`chatService`) — isola o app dos detalhes de rede e do formato de
  streaming. Trocar de backend mexe só nesse arquivo.
- **Facade / Custom Hook** (`useChat`) — concentra estado de mensagens,
  carregamento e erro; os componentes só consomem o que precisam.
- **Composição de componentes** — o arquivo único virou peças pequenas
  (`ChatHeader`, `MessageList`, `Composer`, ...), cada uma com uma
  responsabilidade.
- **Módulo de configuração** (`config/demolay.js`) — conteúdo e marca separados
  da lógica.

## Como rodar localmente

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Configure a chave da API:

   ```bash
   cp .env.example .env
   # edite .env e coloque sua ANTHROPIC_API_KEY
   ```

3. Rode o app:

   ```bash
   npm run dev
   ```

   O próprio `npm run dev` já serve o `/api/chat` (via plugin no
   `vite.config.js`), então a conversa funciona de ponta a ponta:

   - **Com `ANTHROPIC_API_KEY` no `.env`** → respostas reais da Claude.
   - **Sem a chave** → **modo demonstração** (resposta falsa em streaming), útil
     para testar o visual e o fluxo sem gastar nada.

   > Quer validar o ambiente serverless igual ao de produção? Use
   > `npm i -g vercel && vercel dev`. Mas para o dia a dia, `npm run dev` basta.

## Como publicar (deploy)

O projeto está pronto para a **Vercel**:

1. Suba o repositório no GitHub e importe em [vercel.com](https://vercel.com).
2. Em **Settings → Environment Variables**, adicione:
   - `ANTHROPIC_API_KEY` — sua chave da Anthropic
   - `CLAUDE_MODEL` — *(opcional)* modelo a usar
3. Deploy. A Vercel detecta o Vite e publica as funções de `api/` sozinha.

## Configuração

| Variável            | Obrigatória | Padrão              | Descrição                                  |
| ------------------- | ----------- | ------------------- | ------------------------------------------ |
| `ANTHROPIC_API_KEY` | Sim         | —                   | Chave da API da Claude                     |
| `CLAUDE_MODEL`      | Não         | `claude-sonnet-4-6` | Modelo. Para respostas mais sofisticadas, use `claude-opus-4-8`. |

---

Respostas geradas por IA com base em informações públicas. Para dados do
capítulo local, consulte o [site oficial](https://www.demolay.org.br/).
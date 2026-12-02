# 📋 Plano do projeto: assistente-juridico-electron

_Gerado em 02/12/2026, 05:46:13 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 65 |
| Linhas | 82.886 |
| Telas/páginas | 20 |
| Rotas do backend | 0 |
| Chamadas do app | 48 |
| Tabelas do banco | 0 |
| Variáveis de ambiente | 1 |

**Linguagens:** Imagem (33), JavaScript (14), Imagem SVG (6), HTML (4), JSON (3), Ícone (2), CSS (1), Outros (1), Markdown (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 2 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🔌 O app chama 47 endereço(s) que o backend deste projeto NÃO tem — veja "O que falta no backend"
3. 🔐 Criar um .env.example com: NODE_ENV (os valores você coloca no servidor, nunca no código)
4. 📝 Criar um README.md explicando como rodar
5. 🚫 Criar .gitignore (não mandar node_modules ao GitHub)

## 🚀 Por onde começa
- `app/index.html`
- `index.html`
- `main.js`

## ⌨️ Comandos (package.json)
| Pasta | Comando | O que roda |
|---|---|---|
| . | `npm run start` | `electron .` |
| . | `npm run build:win` | `electron-builder --win` |
| . | `npm run build:mac` | `electron-builder --mac` |
| . | `npm run build:linux` | `electron-builder --linux` |
| . | `npm run build:all` | `electron-builder -mwl` |

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `/` | app/assets/index-D43Wn5Im.js |
| `/jurisprudencia` | app/assets/index-D43Wn5Im.js |
| `/playground` | app/assets/index-D43Wn5Im.js |
| `/token` | app/assets/index-D43Wn5Im.js |
| `/comparador` | app/assets/index-D43Wn5Im.js |
| `/auditoria` | app/assets/index-D43Wn5Im.js |
| `/consulta` | app/assets/index-D43Wn5Im.js |
| `/painel` | app/assets/index-D43Wn5Im.js |
| `/corporativo` | app/assets/index-D43Wn5Im.js |
| `/pdpj` | app/assets/index-D43Wn5Im.js |
| `/tramitacao` | app/assets/index-D43Wn5Im.js |
| `/filtrador` | app/assets/index-D43Wn5Im.js |
| `/previdenciario` | app/assets/index-D43Wn5Im.js |
| `/robo-djen` | app/assets/index-D43Wn5Im.js |
| `/codigo` | app/assets/index-D43Wn5Im.js |
| `/comunicacoes` | app/assets/index-D43Wn5Im.js |
| `/configuracoes` | app/assets/index-D43Wn5Im.js |
| `app/auditoria.html` | app/auditoria.html |
| `app/index.html` | app/index.html |
| `index.html` | index.html |

## 🖥️ Rotas do backend
_Nenhum encontrado._

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| POST | `/chat/completions` | app/assets/index-D43Wn5Im.js |
| POST | `/api/code/run` | app/assets/index-D43Wn5Im.js |
| POST | `/api/tts` | app/assets/index-D43Wn5Im.js |
| POST | `/api/voice-chat` | app/assets/index-D43Wn5Im.js |
| POST | `/api/doc-templates/upload-docx` | app/assets/index-D43Wn5Im.js |
| POST | `/api/export/word-with-template` | app/assets/index-D43Wn5Im.js |
| POST | `/api/jurisprudencia/buscar` | app/assets/index-D43Wn5Im.js |
| POST | `/api/code-assistant` | app/assets/index-D43Wn5Im.js |
| POST | `/api/upload/transcribe` | app/assets/index-D43Wn5Im.js |
| POST | `/api/ai/process` | app/assets/index-D43Wn5Im.js |
| POST | `/api/ai/refine` | app/assets/index-D43Wn5Im.js |
| POST | `/api/git-push` | app/assets/index-D43Wn5Im.js |
| GET | `/api/jwt/status` | app/assets/index-D43Wn5Im.js |
| POST | `/api/jwt/generate` | app/assets/index-D43Wn5Im.js |
| POST | `/api/datajud/consulta` | app/assets/index-D43Wn5Im.js |
| POST | `/api/datajud/consulta-oab` | app/assets/index-D43Wn5Im.js |
| GET | `/api/corporativo/advogado/cpf/${R}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/corporativo/advogado/oab/${d}/${R}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/corporativo/magistrados/${w}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/pdpj/status` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/test-connection` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/comunicacoes` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/representados` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/habilitacao` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/pessoa` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/test` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/clientes?page=${d}&per_page=20` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/clientes/${h.id}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/usuarios` | app/assets/index-D43Wn5Im.js |
| GET | `/api/djen/config` | app/assets/index-D43Wn5Im.js |
| POST | `/api/djen/gerar-token` | app/assets/index-D43Wn5Im.js |
| GET | `/api/pesquisa/oab?${A}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/pesquisa/processo?${A}` | app/assets/index-D43Wn5Im.js |
| POST | `/api/upload/extract-text` | app/assets/index-D43Wn5Im.js |
| POST | `/api/cnj/comunicacoes` | app/assets/index-D43Wn5Im.js |
| POST | `/api/settings/test-ai-key` | app/assets/index-D43Wn5Im.js |
| GET | `/api/snippets` | app/assets/index-D43Wn5Im.js |
| GET | `/api/custom-actions` | app/assets/index-D43Wn5Im.js |
| GET | `/api/ementas` | app/assets/index-D43Wn5Im.js |
| GET | `/api/ai-history` | app/assets/index-D43Wn5Im.js |
| GET | `/api/prompt-templates` | app/assets/index-D43Wn5Im.js |
| GET | `/api/doc-templates` | app/assets/index-D43Wn5Im.js |
| GET | `/api/processos` | app/assets/index-D43Wn5Im.js |
| GET | `/api/settings/tramitacao_token` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/notas` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/publicacoes` | app/assets/index-D43Wn5Im.js |
| GET | `/api/djen/clientes` | app/assets/index-D43Wn5Im.js |
| GET | `/api/djen/publicacoes` | app/assets/index-D43Wn5Im.js |

## 🔌 O que falta no backend
O app chama estes endereços, mas **nenhuma rota deste projeto responde**. Ou o backend ficou na Replit, ou está em outro projeto. Para recriar, cada linha vira uma rota:

| Método | Endereço | Quem chama |
|---|---|---|
| POST | `/api/code/run` | app/assets/index-D43Wn5Im.js |
| POST | `/api/tts` | app/assets/index-D43Wn5Im.js |
| POST | `/api/voice-chat` | app/assets/index-D43Wn5Im.js |
| POST | `/api/doc-templates/upload-docx` | app/assets/index-D43Wn5Im.js |
| POST | `/api/export/word-with-template` | app/assets/index-D43Wn5Im.js |
| POST | `/api/jurisprudencia/buscar` | app/assets/index-D43Wn5Im.js |
| POST | `/api/code-assistant` | app/assets/index-D43Wn5Im.js |
| POST | `/api/upload/transcribe` | app/assets/index-D43Wn5Im.js |
| POST | `/api/ai/process` | app/assets/index-D43Wn5Im.js |
| POST | `/api/ai/refine` | app/assets/index-D43Wn5Im.js |
| POST | `/api/git-push` | app/assets/index-D43Wn5Im.js |
| GET | `/api/jwt/status` | app/assets/index-D43Wn5Im.js |
| POST | `/api/jwt/generate` | app/assets/index-D43Wn5Im.js |
| POST | `/api/datajud/consulta` | app/assets/index-D43Wn5Im.js |
| POST | `/api/datajud/consulta-oab` | app/assets/index-D43Wn5Im.js |
| GET | `/api/corporativo/advogado/cpf/${R}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/corporativo/advogado/oab/${d}/${R}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/corporativo/magistrados/${w}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/pdpj/status` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/test-connection` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/comunicacoes` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/representados` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/habilitacao` | app/assets/index-D43Wn5Im.js |
| POST | `/api/pdpj/pessoa` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/test` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/clientes` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/clientes/${h.id}` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/usuarios` | app/assets/index-D43Wn5Im.js |
| GET | `/api/djen/config` | app/assets/index-D43Wn5Im.js |
| POST | `/api/djen/gerar-token` | app/assets/index-D43Wn5Im.js |
| GET | `/api/pesquisa/oab` | app/assets/index-D43Wn5Im.js |
| GET | `/api/pesquisa/processo` | app/assets/index-D43Wn5Im.js |
| POST | `/api/upload/extract-text` | app/assets/index-D43Wn5Im.js |
| POST | `/api/cnj/comunicacoes` | app/assets/index-D43Wn5Im.js |
| POST | `/api/settings/test-ai-key` | app/assets/index-D43Wn5Im.js |
| GET | `/api/snippets` | app/assets/index-D43Wn5Im.js |
| GET | `/api/custom-actions` | app/assets/index-D43Wn5Im.js |
| GET | `/api/ementas` | app/assets/index-D43Wn5Im.js |
| GET | `/api/ai-history` | app/assets/index-D43Wn5Im.js |
| GET | `/api/prompt-templates` | app/assets/index-D43Wn5Im.js |
| GET | `/api/doc-templates` | app/assets/index-D43Wn5Im.js |
| GET | `/api/processos` | app/assets/index-D43Wn5Im.js |
| GET | `/api/settings/tramitacao_token` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/notas` | app/assets/index-D43Wn5Im.js |
| GET | `/api/tramitacao/publicacoes` | app/assets/index-D43Wn5Im.js |
| GET | `/api/djen/clientes` | app/assets/index-D43Wn5Im.js |
| GET | `/api/djen/publicacoes` | app/assets/index-D43Wn5Im.js |

## 🗄️ Banco de dados
_Nenhuma tabela encontrada._

## 🔐 Variáveis de ambiente (configurar no servidor)
- `NODE_ENV`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- api.groq.com
- openrouter.ai
- api.anthropic.com
- api.openai.com
- generativelanguage.googleapis.com
- console.groq.com
- platform.openai.com
- api.openrouter.ai

## 🌐 Serviços de fora que ele acessa
- aistudio.google.com
- api.anthropic.com
- api.groq.com
- api.openai.com
- api.openrouter.ai
- api.perplexity.ai
- api.together.xyz
- api.x.ai
- cdnjs.cloudflare.com
- comunicaapi.pje.jus.br
- console.groq.com
- datajud-wiki.cnj.jus.br
- elevenlabs.io
- generativelanguage.googleapis.com
- goo.gl
- huggingface.co
- ns.adobe.com
- openrouter.ai
- perplexity.ai
- planilha.tramitacaointeligente.com.br
- platform.openai.com
- prosemirror.net
- purl.oclc.org
- radix-ui.com
- stuk.github.io
- together.ai
- unpkg.com
- virtserver.swaggerhub.com
- www.apache.org
- www.perplexity.ai
- www.xfa.org

## 🧹 Arquivos com coisa da Replit
- app/service-worker.js
- service-worker.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Variáveis: cadastrar 1 variável(is) no servidor (lista acima).
4. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
5. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 app/
│  ├─ 📁 assets/
│  │  ├─ _commonjs-dynamic-modules-TDtrdbi3.js
│  │  ├─ index-BgWec8kM.js
│  │  ├─ index-D43Wn5Im.js
│  │  ├─ index-DyR0HLhG.css
│  │  ├─ mammoth.browser-CKl07MBh.js
│  │  ├─ pdf-gh-BrLFn.js
│  │  ├─ pdf.worker-BgryrOlp.mjs
│  │  ├─ tiptap-C0-As83Z.js
│  │  ├─ ui-oIe3ZHB5.js
│  │  └─ vendor-B26YdgYl.js
│  ├─ 📁 icons/
│  │  ├─ apple-touch-icon.png
│  │  ├─ icon-128.png
│  │  ├─ icon-144.png
│  │  ├─ icon-152.png
│  │  ├─ icon-16.png
│  │  ├─ icon-180.png
│  │  ├─ icon-192.png
│  │  ├─ icon-32.png
│  │  ├─ icon-384.png
│  │  ├─ icon-48.png
│  │  ├─ icon-512.png
│  │  ├─ icon-72.png
│  │  ├─ icon-96.png
│  │  ├─ icon.svg
│  │  ├─ maskable-192.png
│  │  ├─ maskable-512.png
│  │  └─ maskable.svg
│  ├─ 404.html
│  ├─ auditoria.html
│  ├─ favicon.ico
│  ├─ favicon.svg
│  ├─ icon-192.png
│  ├─ icon-512.png
│  ├─ icon.svg
│  ├─ index.html
│  ├─ manifest.json
│  ├─ manifest.webmanifest
│  ├─ opengraph.jpg
│  ├─ service-worker.js
│  └─ sw.js
├─ 📁 icons/
│  ├─ apple-touch-icon.png
│  ├─ icon-128.png
│  ├─ icon-144.png
│  ├─ icon-152.png
│  ├─ icon-16.png
│  ├─ icon-180.png
│  ├─ icon-192.png
│  ├─ icon-32.png
│  ├─ icon-384.png
│  ├─ icon-48.png
│  ├─ icon-512.png
│  ├─ icon-72.png
│  ├─ icon-96.png
│  ├─ icon.svg
│  ├─ maskable-192.png
│  ├─ maskable-512.png
│  └─ maskable.svg
├─ favicon.ico
├─ index.html
├─ main.js
├─ manifest.json
├─ package.json
├─ preload.js
├─ README-ELECTRON.md
└─ service-worker.js
```

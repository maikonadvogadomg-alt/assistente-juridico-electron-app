# 🧬 Receita para recriar: Assistente IA Jurídico

_Gerada sem IA, lendo 66 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Assistente IA Jurídico
- **Partes de código:** 14 (4 tela, 9 logica, 0 servidor, 0 dados, 1 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** ${t}, electron, path

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-commonjs-dynamic-modules-tdtrd.js← logica (era app/assets/_commonjs-dynamic-modules-TDtrdbi3.js)
js/15-vendor-b26ydgyl.js← logica (era app/assets/vendor-B26YdgYl.js)
js/20-index-bgwec8km.js← logica (era app/assets/index-BgWec8kM.js)
js/25-mammoth-browser-ckl07mbh.js← logica (era app/assets/mammoth.browser-CKl07MBh.js)
js/30-pdf-gh-brlfn.js ← logica (era app/assets/pdf-gh-BrLFn.js)
js/35-ui-oie3zhb5.js  ← logica (era app/assets/ui-oIe3ZHB5.js)
js/40-tiptap-c0-as83z.js← logica (era app/assets/tiptap-C0-As83Z.js)
js/45-preload.js      ← logica (era preload.js)
js/50-404.js          ← Assistente IA Jurídico (era app/404.html)
js/55-index-d43wn5im.js← tela (era app/assets/index-D43Wn5Im.js)
js/60-app.js          ← Assistente IA Jurídico (era app/index.html)
js/65-inicio.js       ← assistente-juridico-electron — assistente-juridico-electron (era index.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `app/assets/_commonjs-dynamic-modules-TDtrdbi3.js` | `js/10-commonjs-dynamic-modules-tdtrd.js` | logica | — | — |
| 2 | `app/assets/vendor-B26YdgYl.js` | `js/15-vendor-b26ydgyl.js` | logica | which | — |
| 3 | `app/assets/index-BgWec8kM.js` | `js/20-index-bgwec8km.js` | logica | — | vendor-B26YdgYl.js, _commonjs-dynamic-modules-TDtrdbi3.js |
| 4 | `app/assets/mammoth.browser-CKl07MBh.js` | `js/25-mammoth-browser-ckl07mbh.js` | logica | — | vendor-B26YdgYl.js, _commonjs-dynamic-modules-TDtrdbi3.js |
| 5 | `app/assets/pdf-gh-BrLFn.js` | `js/30-pdf-gh-brlfn.js` | logica | — | — |
| 6 | `app/assets/ui-oIe3ZHB5.js` | `js/35-ui-oie3zhb5.js` | logica | — | vendor-B26YdgYl.js |
| 7 | `app/assets/tiptap-C0-As83Z.js` | `js/40-tiptap-c0-as83z.js` | logica | — | vendor-B26YdgYl.js, ui-oIe3ZHB5.js |
| 8 | `main.js` | css/app.css | logica | createWindow | — |
| 9 | `preload.js` | `js/45-preload.js` | logica | — | — |
| 10 | `app/404.html` | `js/50-404.js` | tela | Assistente IA Jurídico | index-D43Wn5Im.js, vendor-B26YdgYl.js, ui-oIe3ZHB5.js, tiptap-C0-As83Z.js |
| 11 | `app/assets/index-D43Wn5Im.js` | `js/55-index-d43wn5im.js` | tela | — | ui-oIe3ZHB5.js, vendor-B26YdgYl.js, tiptap-C0-As83Z.js, pdf-gh-BrLFn.js |
| 12 | `app/index.html` | `js/60-app.js` | tela | Assistente IA Jurídico | index-D43Wn5Im.js, vendor-B26YdgYl.js, ui-oIe3ZHB5.js, tiptap-C0-As83Z.js |
| 13 | `index.html` | `js/65-inicio.js` | tela | assistente-juridico-electron — assistente-juridico-electron | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |
| 14 | `app/assets/index-DyR0HLhG.css` | css/app.css | estilo | — | — |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Assistente IA Jurídico" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-commonjs-dynamic-modules-tdtrd.js` (era `app/assets/_commonjs-dynamic-modules-TDtrdbi3.js`, 2 linhas)

```text
Crie js/10-commonjs-dynamic-modules-tdtrd.js. Ele é uma parte de logica do app.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-vendor-b26ydgyl.js` (era `app/assets/vendor-B26YdgYl.js`, 2 linhas)

```text
Crie js/15-vendor-b26ydgyl.js. Ele é uma parte de logica do app.
No app original ele tinha estas funções/partes: which.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-index-bgwec8km.js` (era `app/assets/index-BgWec8kM.js`, 222 linhas)

```text
Crie js/20-index-bgwec8km.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/15-vendor-b26ydgyl.js, js/10-commonjs-dynamic-modules-tdtrd.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-mammoth-browser-ckl07mbh.js` (era `app/assets/mammoth.browser-CKl07MBh.js`, 221 linhas)

```text
Crie js/25-mammoth-browser-ckl07mbh.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/15-vendor-b26ydgyl.js, js/10-commonjs-dynamic-modules-tdtrd.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-pdf-gh-brlfn.js` (era `app/assets/pdf-gh-BrLFn.js`, 13 linhas)

```text
Crie js/30-pdf-gh-brlfn.js. Ele é uma parte de logica do app.
O original usava as bibliotecas ${t}: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-ui-oie3zhb5.js` (era `app/assets/ui-oIe3ZHB5.js`, 53 linhas)

```text
Crie js/35-ui-oie3zhb5.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/15-vendor-b26ydgyl.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-tiptap-c0-as83z.js` (era `app/assets/tiptap-C0-As83Z.js`, 150 linhas)

```text
Crie js/40-tiptap-c0-as83z.js. Ele é uma parte de logica do app.
Ele usa o que já foi criado em: js/15-vendor-b26ydgyl.js, js/35-ui-oie3zhb5.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-preload.js` (era `preload.js`, 7 linhas)

```text
Crie js/45-preload.js. Ele é uma parte de logica do app.
O original usava as bibliotecas electron: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-404.js` (era `app/404.html`, 39 linhas)

```text
Crie js/50-404.js. Ele faz: Assistente IA Jurídico.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-index-d43wn5im.js` (era `app/assets/index-D43Wn5Im.js`, 753 linhas)

```text
Crie js/55-index-d43wn5im.js. Ele é uma parte de tela do app.
Ele usa o que já foi criado em: js/35-ui-oie3zhb5.js, js/15-vendor-b26ydgyl.js, js/40-tiptap-c0-as83z.js, js/30-pdf-gh-brlfn.js, js/25-mammoth-browser-ckl07mbh.js, js/20-index-bgwec8km.js (pelo APP).
Ele chamava estes endereços: ${y.replace(/\/$/,, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?key=${s.gemini_api_key}&alt=sse, ${m.replace(/\/$/,, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${c}, /api/code/run, /api/tts, /api/voice-chat, /api/doc-templates/upload-docx, /api/export/word-with-template, /api/jurisprudencia/buscar, /api/code-assistant, /api/upload/transcribe, /api/ai/process, /api/ai/refine, /api/git-push, ${u}/chat/completions, /api/jwt/status, /api/jwt/generate, /api/datajud/consulta, /api/datajud/consulta-oab. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-app.js` (era `app/index.html`, 39 linhas)

```text
Crie js/60-app.js. Ele faz: Assistente IA Jurídico.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-inicio.js` (era `index.html`, 81 linhas)

```text
Crie js/65-inicio.js. Ele faz: assistente-juridico-electron — assistente-juridico-electron.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-commonjs-dynamic-modules-tdtrd.js, js/15-vendor-b26ydgyl.js, js/20-index-bgwec8km.js, js/25-mammoth-browser-ckl07mbh.js, js/30-pdf-gh-brlfn.js, js/35-ui-oie3zhb5.js, js/40-tiptap-c0-as83z.js, js/45-preload.js, js/50-404.js, js/55-index-d43wn5im.js, js/60-app.js, js/65-inicio.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.

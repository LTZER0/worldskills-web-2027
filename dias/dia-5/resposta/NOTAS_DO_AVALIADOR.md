# Notas do Avaliador — Dia 5 (Git CLI + Mini-Prova Módulo A)

## Parte A — Gabarito Git CLI (*Measurement*)
```bash
git status
git log --oneline -n 5
git checkout -b feature/dia-5-modulo-a
# ... 3+ commits semânticos durante o desenvolvimento ...
git switch main
git merge feature/dia-5-modulo-a
git branch -d feature/dia-5-modulo-a
git log --oneline --graph -n 8
```
O avaliador verifica:
- Histórico organizado com commits descritivos (`feat:`, `style:`, `fix:`).
- Branch criada, mesclada corretamente na `main` e limpa após o merge.
- Nenhum arquivo lixo ou temporário commitado.

---

## Parte B — Rubrica Oficial da Mini-Prova Módulo A

### *Measurement* (Objetivos — 0 ou 100%)
1. **SEO & Metadados:** `lang="pt-BR"`, `<title>`, `<meta name="description">`, Open Graph (`og:*`), `<link rel="canonical">` e JSON-LD (`@type: "Event"`).
2. **HTML5 Semântico & W3C:** zero `id` duplicado, zero `&` solto (`&amp;`), zero `href=""`, um único `<h1>`, hierarquia `h1 → h2 → h3`, landmarks `<header>`, `<nav aria-label>`, `<main id="conteudo-principal">`, `<section aria-labelledby>`, `<article>`, `<time datetime>`, `<footer>`.
3. **Layout & Posicionamento:**
   - `.site-header` com `position: sticky; top: 0; z-index: 100;`.
   - `.track-media` com `position: relative; overflow: hidden;` + `.badge` `position: absolute; z-index: 10;` + zoom suave na **`img`** sem vazar!
   - `.tracks-grid` com `repeat(auto-fit, minmax(260px, 1fr))` e `.track-featured` com `grid-column: span 2` em `>= 1024px`.
   - `.back-to-top` com `position: fixed; z-index: 90;` + `scroll-behavior: smooth`.
   - Botões/links alinhados na base dos cards (`flex-direction: column` + `flex: 1` + `margin-top: auto`).
4. **Acessibilidade WCAG 2.1 AA:**
   - Skip link funcional no topo do `<body>` visível ao apertar `Tab`.
   - Contraste >= 4.5:1 em **todos** os textos, botões, dicas e rodapé (incluindo overlay escuro no Hero!).
   - Formulário com `<label for>` em cada campo (`nome`, `email`, `trilha`, `mod-presencial`, `mod-online`), `type="email"`, `autocomplete`, `aria-describedby`, `<fieldset>`/`<legend>`, `<button type="submit">` real e `role="status" aria-live="polite"`.
   - `:focus-visible` visível e `@media (prefers-reduced-motion: reduce)`.
5. **Responsividade:** zero barra de rolagem horizontal em **375px**, **768px** e **1280px**.

### *Judgement* (0 a 3)
- Coesão visual (variáveis `:root`, espaçamento consistente, tipografia fluida com `clamp()`).
- Zoom suave e micro-interações polidas sem exageros.
- Navegação limpa por teclado (`Tab`) e lista de títulos/links/landmarks compreensível no NVDA (`Insert + F7`).

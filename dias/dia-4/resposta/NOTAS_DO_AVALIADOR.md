# Notas do Avaliador — Dia 4 (W3C, SEO & Acessibilidade WCAG)

Veja todos os **15 bugs reais** que estavam escondidos em `../aulas/` e por que cada correção garante nota máxima na WorldSkills:

## W3C & HTML5 Semântico (*Measurement*)
1. **Falta de `lang="pt-BR"` no `<html>`:** leitores de tela (NVDA) passam a pronunciar o texto em português corretamente.
2. **ID duplicado (`id="topo"` no `<body>` e no `<div>` do header):** erro grave no W3C; ficou apenas no `<body>`.
3. **Semântica de Landmarks:** `div.topo`, `div.menu`, `div.hero`, `div.secao`, `div.card`, `div.rodape` viraram `<header>`, `<nav aria-label="Navegação principal">`, `<main id="conteudo-principal">`, `<section aria-labelledby="...">`, `<article>` e `<footer>`.
4. **Hierarquia de títulos quebrada:** havia **dois `<h1>`** e vários **`<h4>`** pulando `<h2>` e `<h3>`. Agora: um único `<h1>` → `<h2>` nas seções → `<h3>` nos cards e mentores.
5. **Caractere `&` solto:** todos escapados como `&amp;` para passar 100% liso no validador W3C.
6. **Links vazios (`href=""`) e texto genérico (`"Clique aqui"`, `"Saiba mais"`):** substituídos por âncoras válidas e textos descritivos para SEO e leitores de tela (`"Garantir minha vaga"`, `"Inscrever-se na trilha Front-end"`).
7. **Data semântica:** uso de `<time datetime="2027-01-24">`.

## SEO Técnico (*Measurement* + *Judgement*)
8. **`<title>` genérico (`"Site"`) e falta de `<meta name="description">`:** adicionados título descritivo, meta description, `<link rel="canonical">`, meta tags **Open Graph** (`og:*`) e **JSON-LD (`@type: "Event"`)**.

## Acessibilidade WCAG 2.1 AA (*Measurement* + *Judgement*)
9. **Imagens sem `alt` ou com `alt` genérico (`"foto"`, `"imagem2"`, `"avatar"`):** substituídas por descrições reais e únicas.
10. **Falta de Skip Link:** adicionado `<a href="#conteudo-principal" class="skip-link">` que aparece no topo ao apertar `Tab`.
11. **Botão falso `<div onclick="...">`:** não é focável por teclado nem reconhecido como botão pelo NVDA! Trocado por `<button type="submit">`.
12. **Formulário inacessível:**
    - Cada `<input>`/`<select>` agora tem `<label for="...">` ligado ao `id`.
    - Campo de e-mail usa `type="email"`, `autocomplete="email"` e `aria-describedby="dica-email"`.
    - Opções de modalidade agrupadas com `<fieldset>` e `<legend>`.
    - Feedback de envio com `role="status" aria-live="polite"` para ser anunciado pelo NVDA!
13. **Baixo contraste de cores:** corrigidos os textos `#94a3b8` no fundo branco, `#60a5fa` com texto branco, `#475569` no rodapé escuro `#0f172a` e adicionado `linear-gradient` escuro sobre a imagem do Hero (todos agora passam com folga em **AA/AAA**).
14. **`outline: none` sem substituto:** removido e trocado por `:focus-visible` laranja (`#ea580c`) bem visível em qualquer elemento interativo.
15. **Fonte minúscula e movimento reduzido:** dica do formulário aumentada para `0.875rem` e adicionado `@media (prefers-reduced-motion: reduce)`.

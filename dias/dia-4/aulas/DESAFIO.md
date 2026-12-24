# Desafio Dia 4 — Auditoria W3C, SEO & Acessibilidade (WCAG + NVDA)

**Missão:** Você recebeu a página **"TechSkills Summit 2027 — Inscrição"**, mas o dev anterior deixou **mais de 14 erros** escondidos de **W3C**, **SEO** e **Acessibilidade WCAG**!

**Onde trabalhar:** Edite `index.html` e `style.css` **nesta pasta (`aulas/`)**.  
**Regra de ouro:** Tente achar e consertar TODOS os erros sozinho primeiro — só abra `../resposta/` e `NOTAS_DO_AVALIADOR.md` depois!

---

## Checklist de Correção (*Measurement* — 0 ou 100%)

### 1. SEO & Metadados no `<head>`
- [ ] Adicionar `lang="pt-BR"` no `<html>`.
- [ ] Melhorar o `<title>` (evitar `"Site"` / `"Document"`!).
- [ ] Adicionar `<meta name="description" content="...">` claro e objetivo.
- [ ] Adicionar meta tags **Open Graph** (`og:title`, `og:description`, `og:type`, `og:locale`, `og:image`).
- [ ] **Bônus:** adicionar `<script type="application/ld+json">` descrevendo o evento (`@type: "Event"`).

### 2. HTML5 Semântico & Validação W3C
- [ ] Eliminar **qualquer `id` duplicado** (cada `id` deve existir uma única vez!).
- [ ] Escapar todos os **`&` soltos** como `&amp;`.
- [ ] Corrigir a **hierarquia de títulos** (apenas **um `<h1>`**, depois `<h2>` nas seções e `<h3>` nos cards — sem pular de `h1` para `h4`!).
- [ ] Trocar `<div onclick="...">` por elementos nativos (`<button type="submit">` ou `<a href="...">`).
- [ ] Trocar todos os links vazios (`href=""`) por âncoras/destinos válidos e textos descritivos (chega de `"Clique aqui"`!).
- [ ] Usar `<header>`, `<nav aria-label="...">`, `<main id="conteudo-principal">`, `<section aria-labelledby="...">`, `<article>`, `<time datetime="...">` e `<footer>`.
- [ ] Garantir fechamento correto de todas as tags e `alt` em **100% das `<img>`**.

### 3. Acessibilidade WCAG 2.1 AA
- [ ] Adicionar **Skip Link** (`Pular para o conteúdo principal`) no topo do `<body>`, visível ao receber foco via `Tab`.
- [ ] Escrever **`alt` descritivo** em cada imagem informativa (e `aria-hidden="true"` em ícones/emojis decorativos).
- [ ] **Formulário de inscrição 100% acessível:**
  - `<label for="...">` conectado ao `id` de cada campo (`nome`, `email`, `trilha`).
  - `autocomplete` adequado (`name`, `email`).
  - `<fieldset>` + `<legend>` agrupando os `radio` buttons da modalidade (Presencial / Online).
  - `aria-describedby` conectando o campo de e-mail à sua mensagem de ajuda.
- [ ] **Contraste >= 4.5:1** em **todos** os textos, placeholders/dicas, botões e rodapé (incluindo camada escura sobre a foto do Hero!).
- [ ] **Remover `outline: none`** sem substituto — configurar **`:focus-visible`** bem visível (ex: contorno laranja/âmbar de 3px!).
- [ ] Adicionar `@media (prefers-reduced-motion: reduce)` no CSS.

### 4. Teste Real (Judgement — 0 a 3)
- [ ] Navegar a página inteira **sem mouse** (`Tab`, `Shift + Tab`, `Enter`, `Espaço`) — conferir se o foco aparece em tudo e se o **Skip Link** funciona!
- [ ] Testar no DevTools (`Ctrl + Shift + M`) em **375px**, **768px** e **1280px** (zero scroll horizontal!).
- [ ] **Se tiver NVDA:** apertar `Insert + F7` e conferir se **Títulos**, **Links** e **Landmarks** estão limpos e compreensíveis.
- [ ] **Se tiver internet:** passar no [W3C Validator](https://validator.w3.org/#validate_by_input) e rodar o **Lighthouse** no Chrome/Edge (meta: **95–100** em Acessibilidade e SEO!).

---

## Como entregar para eu corrigir

```bash
git add .
git commit -m "Conclui desafio dia 4 - W3C, SEO e Acessibilidade"
git push
```
Depois me avise no chat: **"Subi o dia 4, pode corrigir!"**

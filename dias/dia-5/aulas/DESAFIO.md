# Desafio Dia 5 — Git CLI + Mini-Prova Módulo A (Design)

Hoje são **2 partes** — faça na ordem!

---

## Parte A — Laboratório Git CLI (15 min)

Pratique no terminal (dentro da pasta do repositório):

1. Confira o estado atual com `git status` e veja os últimos 5 commits com `git log --oneline -n 5`.
2. Crie uma nova branch para fazer a Mini-Prova:
   ```bash
   git checkout -b feature/dia-5-modulo-a
   ```
3. Faça **pelo menos 3 commits semânticos separados** durante a Mini-Prova:
   - Ex: `feat: estrutura html5 semantica e seo do modulo a`
   - Ex: `style: layout responsivo mobile-first e animacoes css`
   - Ex: `feat: formulario acessivel e feedback aria-live`
4. Quando terminar e testar tudo:
   ```bash
   git switch main
   git merge feature/dia-5-modulo-a
   git branch -d feature/dia-5-modulo-a
   ```
5. Confira o resultado visual da sua história com `git log --oneline --graph -n 8`.

---

## Parte B — Mini-Prova Cronometrada Módulo A (90 min!)

**Cronômetro sugerido:** **90 minutos** (tente NÃO consultar os Dias 1–4 nem `../resposta/`!).  
**Tema:** Landing Page oficial **"TechSkills Conf 2027 — Edição Brasil"**  
**Onde programar:** `index.html` e `style.css` **nesta pasta (`aulas/`)**.  
**Assets offline disponíveis:** `../../../assets/images/` e `../../../assets/icons/` (3 níveis).

### Requisitos Obrigatórios (*Measurement* — 0 ou 100%)

1. **SEO & Cabeçalho:**
   - `<html lang="pt-BR">`, `<title>` descritivo, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:type`, `og:locale`, `og:image`).
   - **Skip Link** funcional no topo do `<body>` (`Pular para o conteúdo principal`), visível ao receber foco.
2. **HTML5 Semântico & W3C (Zero erros!):**
   - `<header>` (`position: sticky; top: 0; z-index: 100;`) com logo (`logo-techskills.svg`) e `<nav aria-label="Navegação principal">`.
   - `<main id="conteudo-principal">` envolvendo **todas** as seções principais.
   - **Um único `<h1>`**, hierarquia estrita `h1 → h2 → h3` em toda a página.
   - Zero `&` solto (`&amp;`), zero `id` duplicado, zero `href=""` vazio, zero `<div onclick>`.
   - `<footer>` semântico com `&copy;` e links válidos com alto contraste.
3. **Hero com Contraste & Animação:**
   - Fundo com `hero-summit.jpg` + camada escura `linear-gradient` (contraste AA/AAA).
   - Título, data com `<time datetime="2027-01-24">24 de janeiro de 2027</time>`, descrição e CTA descritivo (nada de `"Clique aqui"`!).
   - Animação suave de entrada com `@keyframes` + respeito a `@media (prefers-reduced-motion: reduce)`.
4. **Seção de Trilhas (Grid Automático + Destaque + Badges):**
   - `<h2>` da seção + **4 `<article>` cards** usando `hero-summit.jpg`, `card-frontend.jpg`, `card-backend.jpg` e `card-docker.jpg` com `alt` descritivo único em cada uma.
   - Grid `repeat(auto-fit, minmax(260px, 1fr))` e **no desktop (`>= 1024px`) o 1º card ocupa 2 colunas (`grid-column: span 2`)**.
   - Container da imagem com `position: relative; overflow: hidden;`, selo/badge `position: absolute; z-index: 10;` (`DESTAQUE`, `AO VIVO`, `NOVO`, `CLOUD`) e **zoom suave na `<img>` no `:hover`** sem vazar!
   - Botões/links alinhados na base de cada card (`flex-direction: column` + `margin-top: auto`).
5. **Seção de Mentores:**
   - `<h2>` da seção + **3 `<article>` cards** com `avatar-1.svg`, `avatar-2.svg`, `avatar-3.svg` (com `alt` descritivo!).
6. **Formulário de Inscrição 100% Acessível:**
   - `<label for="...">` ligado ao `id` de **cada** campo (`nome`, `email`, `trilha`).
   - `type="email"`, `autocomplete="name"` / `autocomplete="email"`, `aria-describedby` no e-mail.
   - `<fieldset>` + `<legend>` agrupando os `radio` buttons de modalidade (`Presencial` / `Online`), cada um com seu próprio `id` e `<label for>`.
   - Botão real `<button type="submit">` + região de feedback com `role="status" aria-live="polite"`.
7. **Botão Flutuante Topo & Responsividade:**
   - Link `<a href="#topo">` com `position: fixed; z-index: 90;` e `scroll-behavior: smooth;` no `html`.
   - Zero scroll horizontal em **375px**, **768px** e **1280px**.
   - `:focus-visible` bem visível em **todos** os links, botões e campos.

### Pontos Extras (*Judgement* — 0 a 3)
- Paleta coesa com variáveis `:root`, ótimo espaçamento e hierarquia visual.
- JSON-LD (`@type: "Event"`) no `<head>`.
- Navegação 100% fluida sem mouse + inspeção com NVDA (`Insert + F7`).

---

## Como entregar para eu corrigir

Depois de fazer o merge na `main` (Parte A):
```bash
git push
```
Avise no chat: **"Subi o dia 5, pode corrigir!"** — vou revisar seu **histórico Git** E a **Mini-Prova** completa com nota oficial *Measurement* + *Judgement*, e já abrir a **Fase 2 (JavaScript, Dia 6)**!

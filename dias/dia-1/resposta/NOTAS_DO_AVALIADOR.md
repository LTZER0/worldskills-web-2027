# Notas do Avaliador — Por que este gabarito tira nota máxima?

Compare a sua solução (na pasta `../aulas/`) com esta pasta `resposta/` verificando os pontos abaixo:

1. **HTML5 Semântico & W3C (Measurement):**
   - Usa `<header>`, `<nav aria-label="...">`, `<main>`, `<section>`, `<article>` e `<footer>`.
   - Apenas **um `<h1>`**, depois `<h2>` na seção e `<h3>` nos cards (sem pular níveis!).
   - O caractere `&` em `Docker &amp; Deploy` foi escapado corretamente para passar 100% liso no validador W3C!
2. **Alinhamento dos botões nos Cards (Measurement):**
   - Repare que o 2º card (`Back-end Node`) tem bem mais texto que os outros dois.
   - Como `.card` tem `display: flex; flex-direction: column;` e `.card-btn` tem `margin-top: auto;`, os 3 botões `"Saiba mais"` ficam alinhados na mesma linha inferior!
3. **Zero Scroll Horizontal no Mobile (Measurement + Judgement):**
   - `.header-content`, `.nav-list`, `.hero-actions`, `.cards-container` e `.footer-content` usam `flex-wrap: wrap`.
   - `.card` usa `flex: 1 1 280px`, então em telas estreitas (375px) os cards empilham sozinhos mesmo sem Media Queries!
4. **Acessibilidade & Polimento Visual (Judgement 3/3):**
   - Contraste alto (AAA) em todos os textos e botões.
   - `:focus-visible` configurado — aperte a tecla `Tab` navegando na página para ver o contorno laranja de acessibilidade!
   - Uso de `clamp(2rem, 4vw, 3.25rem)` no `<h1>` para a fonte adaptar suavemente entre celular e desktop.

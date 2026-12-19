# Notas do Avaliador — Dia 3 (Position, Animações & Tailwind v4)

## Parte A (CSS Puro)
1. **Hierarquia de `position`:**
   - `.site-header` usa `position: sticky; top: 0; z-index: 100;` (gruda ao rolar).
   - `.talk-media` usa `position: relative; overflow: hidden;` para ancorar o `.badge` (`position: absolute`) e cortar o `scale(1.06)` da imagem no `:hover` sem vazar!
   - `.back-to-top` usa `position: fixed; bottom: 24px; right: 24px;` + `scroll-behavior: smooth` no `html`.
2. **Animações performáticas:**
   - `@keyframes fadeInUp` e `@keyframes pulse` animam apenas `opacity` e `transform` (propriedades aceleradas por GPU — não causam reflow!).
   - Bloco `@media (prefers-reduced-motion: reduce)` garante conformidade WCAG!

## Parte B (TailwindCSS v4)
1. **Zero CSS manual:** Todo o layout responsivo (`grid-cols-1 md:grid-cols-3`), destaque com selo (`relative` + `absolute -top-3.5 right-6`), alinhamento dos botões (`flex flex-col` + `mt-auto`) e transições (`transition hover:-translate-y-1`) foram feitos em segundos usando utilitários do Tailwind!
2. **Dica de Ouro:** Perceba como saber CSS puro (Dias 1 e 2) tornou o Tailwind instantaneamente legível — você já sabe o que `grid-cols-1`, `md:grid-cols-3`, `flex-col`, `mt-auto`, `relative` e `absolute` fazem por baixo dos panos!

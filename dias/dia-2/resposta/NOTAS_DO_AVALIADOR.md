# Notas do Avaliador — Dia 2 (CSS Grid + Responsividade)

Compare a sua solução em `../aulas/` com esta pasta `resposta/` observando 5 pontos de medalha de ouro:

1. **Zero `height` fixa e zero `width: 60vw`:**
   - Usamos `min-height: 100vh` no `.app-layout` e `width: 100%; max-width: 1280px;` no `.app-main`. Resultado: em **375px**, **768px** e **1280px** nada sobrepõe e nunca aparece barra de rolagem horizontal!
2. **`grid-template-areas` com Mobile-First:**
   - No mobile o menu lateral (`sidebar`) vira uma barra horizontal limpa (`flex-wrap: wrap`), e em `>= 1024px` vira uma barra vertical fixa de `240px` à esquerda!
3. **KPIs com 3 breakpoints reais:**
   - `1fr` (mobile) → `repeat(2, 1fr)` (`640px`) → `repeat(4, 1fr)` (`1024px`).
4. **Galeria combinando `auto-fit` + `span 2`:**
   - `.gallery-grid` adapta sozinha com `repeat(auto-fit, minmax(260px, 1fr))` e no desktop `.track-featured` usa `grid-column: span 2` para ganhar destaque visual!
5. **Flexbox + Grid juntos:**
   - Grid organiza as grades externas; Flexbox alinha o header, o footer e o botão no fundo de cada card (`margin-top: auto` + `flex: 1` no `.track-body`)!

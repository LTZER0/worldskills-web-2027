# Desafio Dia 2 — Mini-Módulo A (CSS Grid + Responsividade Mobile-First)

**Tema:** Painel **TechSkills Hub** — Dashboard Administrativo Responsivo  
**Onde programar:** Edite `index.html` e `style.css` **nesta pasta (`aulas/`)**.  
**Regra:** Só abra `../resposta/` depois que terminar a sua tentativa!

---

## Requisitos Obrigatórios (Critérios *Measurement* — 0 ou 100%)

1. **Estrutura Semântica & Acessibilidade:**
   - Usar `<header>`, `<aside>` (menu lateral com `<nav><ul><li><a>`), `<main>`, `<section>`, `<article>` e `<footer>`.
   - Apenas **um `<h1>`** na página e hierarquia `h1` → `h2` → `h3`.
   - **Todas** as tags `<img>` precisam ter atributo `alt` descritivo (nada de `alt=""` em fotos informativas!).
   - Links com `href="#..."` válidos (nada de `href=""` vazio).

2. **Layout Geral com `grid-template-areas` (Mobile-First):**
   - **Mobile (`< 1024px`):** 1 coluna empilhada (`header` → `sidebar` → `main` → `footer`).
   - **Desktop (`>= 1024px`):** 2 colunas (`240px 1fr`), com `header` no topo ocupando as 2 colunas, `sidebar` à esquerda, `main` à direita e `footer` embaixo ocupando as 2 colunas.
   - A página inteira tem `min-height: 100vh` (NUNCA usar `height` fixa em seções!).

3. **Seção 1 — 4 Cards de Estatísticas (KPIs) com Media Queries:**
   - 4 cards (`Participantes: 1.240`, `Trilhas Ativas: 12`, `Projetos Entregues: 86`, `Taxa de Conclusão: 94%`).
   - **Mobile (`< 640px`):** 1 coluna.
   - **Tablet (`>= 640px`):** 2 colunas (`repeat(2, 1fr)`).
   - **Desktop (`>= 1024px`):** 4 colunas (`repeat(4, 1fr)`).

4. **Seção 2 — Galeria de Trilhas com Grid Automático + Destaque:**
   - Usar `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` com `gap: 24px`.
   - **4 `<article>` cards** usando as imagens do pacote offline (`../../../assets/images/hero-summit.jpg`, `card-frontend.jpg`, `card-backend.jpg`, `card-docker.jpg`), cada um com imagem (`width: 100%; height: 180px; object-fit: cover`), `<h3>`, parágrafo e botão/link.
   - **No Desktop (`>= 1024px`):** o **1º card** (`Palco Principal — Keynote`) deve ser destaque e ocupar **2 colunas** (`grid-column: span 2`).

5. **Responsividade Blindada (Teste nos 3 tamanhos!):**
   - Testar no DevTools (`Ctrl + Shift + M`) em **375px**, **768px** e **1280px**.
   - **Zero barra de rolagem horizontal** em qualquer largura!
   - **Zero sobreposição** de cards por cima do footer ou do menu!

---

## Critérios Visuais (*Judgement* — 0 a 3)

- Header com logo (`../../../assets/icons/logo-techskills.svg`) à esquerda e perfil do usuário (avatar `../../../assets/icons/avatar-1.svg` + nome) à direita usando Flexbox.
- Contraste legível em textos e botões (inclusive no estado `:hover` — nunca texto escuro em fundo escuro!).
- `:focus-visible` configurado para navegação por teclado (`Tab`).

---

## Como entregar para eu corrigir

```bash
git add .
git commit -m "Conclui desafio dia 2 - CSS Grid e Responsividade"
git push
```
Depois me avise: **"Subi o dia 2, pode corrigir!"**

# Desafio Dia 3 — Position, Animações CSS & TailwindCSS v4

Hoje o treino tem **2 partes curtas e super práticas** (sempre edite dentro de `aulas/`, e só abra `../resposta/` depois de tentar!).

---

## Parte A — CSS Puro: `position` + `transition` + `@keyframes`
**Pasta:** `parte-a-animacoes/` (`index.html` e `style.css`)  
**Tema:** Página **"Palestras ao Vivo — TechSkills Summit 2027"**

### Requisitos Obrigatórios (*Measurement*):
1. **Navbar fixa com `position: sticky`:**
   - `<header>` com `position: sticky; top: 0; z-index: 100;` (role a página para ver o menu grudado no topo!).
2. **Hero com animação `@keyframes fadeInUp`:**
   - Ao abrir/recarregar a página, o bloco de texto do Hero entra suavemente de baixo para cima com `opacity: 0 → 1` e `translateY(20px) → 0`.
3. **3 `<article>` Cards com Badge `position: absolute` + Zoom na Imagem:**
   - Use **tags `<article>`** (não `<div>`!) e as imagens de `../../../../assets/images/` (**atenção:** agora são **4 níveis** `../../../../assets/...` porque estamos dentro de `parte-a-animacoes/`!).
   - Cada imagem fica dentro de um container com `position: relative; overflow: hidden;`.
   - Sobre a imagem, coloque um selo/badge com `position: absolute; top: 12px; left: 12px;` (`AO VIVO`, `EM BREVE`, `GRAVADO`).
   - No card `AO VIVO`, adicione uma bolinha vermelha pulsando em loop infinito com **`@keyframes pulse`**.
   - Ao passar o mouse no card (`:hover`): o card sobe suavemente (`translateY`) **e** a imagem dá zoom suave (`scale(1.06)`) sem vazar para fora da borda (`overflow: hidden`)!
   - **Lembre-se do Dia 2:** `alt` descritivo único em cada imagem, `height: 190px; object-fit: cover;`, zero `&` solto (`&amp;`) e zero `href=""` vazio!
4. **Botão Flutuante `"↑ Topo"` com `position: fixed`:**
   - Fixo no canto inferior direito (`bottom: 24px; right: 24px;`) apontando para `#topo` com `scroll-behavior: smooth;` no `html`!
5. **Acessibilidade WCAG:**
   - `:focus-visible` configurado em links/botões **E** bloco `@media (prefers-reduced-motion: reduce)` no CSS!

---

## Parte B — Seu Primeiro Projeto com TailwindCSS v4!
**Pasta:** `parte-b-tailwind/` (`index.html`)  
**Tema:** Seção **"Planos & Ingressos — TechSkills 2027"**

### Requisitos Obrigatórios (*Measurement*):
1. **NÃO escreva arquivo CSS separado** — faça **todo o layout e estilo usando classes do TailwindCSS v4** direto no HTML!
2. **3 `<article>` cards de planos** (`Estudante — R$ 0`, `Profissional — R$ 190` em destaque, `VIP Mentoria — R$ 390`) em um Grid responsivo:
   - Mobile: 1 coluna (`grid-cols-1`)
   - Desktop (`md:`): 3 colunas (`md:grid-cols-3`) com espaçamento (`gap-6`)
3. **Card do meio em destaque:** borda azul destacada (`border-2 border-blue-600`), selo `"Mais Popular"` com posicionamento absoluto (`relative` no card + `absolute -top-3 right-6`), e escala/sombra mais forte.
4. **Botões alinhados na base** usando Flexbox no card (`flex flex-col` + `mt-auto` no botão) + hover suave (`transition hover:-translate-y-1`).

---

## Como entregar para eu corrigir

```bash
git add .
git commit -m "Conclui desafio dia 3 - Position, Animacoes e Tailwind"
git push
```
Depois me avise no chat: **"Subi o dia 3, pode corrigir!"**

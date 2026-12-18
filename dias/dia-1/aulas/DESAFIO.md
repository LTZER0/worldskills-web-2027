# Desafio Dia 1 — Mini-Módulo A (HTML5 Semântico + Flexbox)

**Tema:** Página inicial do evento **TechSkills Summit 2027**  
**Onde programar:** Edite os arquivos `index.html` e `style.css` **nesta pasta (`aulas/`)**.  
**Regra:** Só abra a pasta `../resposta/` depois que terminar a sua tentativa!

---

## Requisitos Obrigatórios (Critérios *Measurement* — 0 ou 100%)

1. **HTML5 Semântico e Válido:**
   - Usar obrigatoriamente as tags `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` e `<footer>`.
   - Ter exatamente **um `<h1>`** (título principal do Hero) e seguir a hierarquia (`h1` → `h2` → `h3`).
   - Menu dentro de `<nav><ul><li><a href="...">`.
2. **Navbar (Flexbox):**
   - Logo (`TechSkills 2027`) à **esquerda** e links (`Sobre`, `Trilhas`, `Inscrição`) + botão `Participar` à **direita**.
   - Tudo alinhado verticalmente no centro (`align-items: center`), sem bolinhas na lista e com `gap`.
   - Deve usar `flex-wrap: wrap` para não quebrar em telas menores.
3. **Seção Hero (Flexbox):**
   - Altura mínima (`min-height: 60vh`), conteúdo centralizado na vertical e horizontal (`flex-direction: column`).
   - Contém: `<h1>`, um parágrafo de descrição e **2 botões lado a lado** (`Inscrever-se` e `Ver Programação`) com `gap`.
4. **Seção "Trilhas do Evento" (3 Cards com Flexbox):**
   - Título da seção (`<h2>`).
   - Container flexível com `display: flex`, `flex-wrap: wrap` e `gap: 24px`.
   - **3 `<article>` cards** (`Front-end`, `Back-end Node`, `Docker & Deploy`) usando `flex: 1 1 280px`.
   - **Teste de ouro:** Escreva um texto **maior** no 2º card do que nos outros dois — mesmo assim, o botão `"Saiba mais"` dos 3 cards precisa ficar perfeitamente **alinhado na base** (dica: `display: flex; flex-direction: column` no card + `margin-top: auto` no botão!).
5. **Footer (Flexbox):**
   - Texto de copyright à esquerda e 2 links (`Contato`, `Regulamento`) à direita (`justify-content: space-between`), com `flex-wrap: wrap`.

---

## Critérios Visuais (*Judgement* — 0 a 3)

- Contraste legível entre texto e fundo (fácil de ler).
- Espaçamento interno (`padding`) confortável — nada colado nas bordas da tela.
- Efeito `:hover` suave em links e botões (e foco visível ao navegar com `Tab`!).
- **Zero barra de rolagem horizontal** ao diminuir a janela do navegador até 375px!

---

## Como entregar para eu corrigir

1. Abra o `index.html` no navegador (Firefox Developer Edition ou Chrome) e teste diminuindo a largura da janela.
2. Rode no terminal:
   ```bash
   git add .
   git commit -m "Conclui desafio dia 1"
   git push
   ```
3. Me avise no chat: **"Subi o dia 1, pode corrigir!"**

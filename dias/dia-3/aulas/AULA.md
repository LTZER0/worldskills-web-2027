# Aula Dia 3 — Position, Animações CSS, TailwindCSS v4 & Gimp

No Dia 1 você anotou que ainda não tinha aprendido animações — **hoje você vai dominar `position`, `transition`, `@keyframes`, dar seu primeiro passo no TailwindCSS v4 e aprender o essencial de Gimp para a prova!**

---

## 1. `position` no CSS (Os 4 valores que você usa em TODA prova)

Por padrão, todo elemento tem `position: static` (segue o fluxo normal da página). Quando você precisa **fixar** ou **sobrepor** elementos, usa um destes 4:

| Valor | O que faz | Uso clássico na WorldSkills |
| :--- | :--- | :--- |
| `sticky` | Fica normal até você rolar a página; quando encosta no `top: 0`, **gruda no topo**! | **Navbar fixa** no topo ao rolar (`position: sticky; top: 0; z-index: 100;`) |
| `relative` | Continua no lugar normal, mas vira a **referência ("âncora")** para filhos `absolute`! | Container de imagem/card que terá um selo por cima |
| `absolute` | Sai do fluxo normal e se posiciona em relação ao **ancestral mais próximo com `relative`** | Selo `"AO VIVO"` ou `"NOVO"` colado no canto da foto (`top: 12px; left: 12px;`) |
| `fixed` | Fica travado na **janela do navegador** mesmo quando você rola a página inteira | Botão flutuante `"↑ Topo"` (`position: fixed; bottom: 24px; right: 24px;`) |

### Exemplo prático (`relative` + `absolute` juntos!):
```css
.card-media {
  position: relative;   /* Âncora! */
  overflow: hidden;     /* Corta o zoom da imagem sem vazar do card! */
}

.badge-live {
  position: absolute;   /* Flutua DENTRO do .card-media */
  top: 12px;
  left: 12px;
  z-index: 10;
}
```
> **Dica:** `z-index` controla quem fica por cima de quem (número maior fica na frente — só funciona em elementos com `position` diferente de `static`!).

---

## 2. Transições (`transition`) e Transformações (`transform`)

**`transition`** suaviza a mudança de um estado para outro (ex: normal → `:hover`).  
**`transform`** move, aumenta ou gira o elemento **sem empurrar os vizinhos** (e com ótima performance de GPU!).

```css
.card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-6px); /* Sobe 6px suavemente */
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.12);
}

/* Zoom suave na imagem dentro do card (lembre de overflow: hidden no pai!) */
.card-img {
  transition: transform 0.4s ease;
}

.card:hover .card-img {
  transform: scale(1.06); /* Cresce 6% sem estourar o card */
}
```

> **Regra de ouro:** Coloque `transition` no estado **NORMAL** (`.card`), não só no `:hover` — assim a animação funciona tanto na ida quanto na volta!

---

## 3. Animações com `@keyframes` e `animation`

Enquanto `transition` precisa de um gatilho (como `:hover`), o **`@keyframes`** cria animações que rodam **sozinhas** ou em loop!

```css
/* 1. Define os passos da animação */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.35);
    opacity: 0.5;
  }
}

/* 2. Aplica nos elementos */
.hero-content {
  animation: fadeInUp 0.7s ease-out both;
}

.live-dot {
  animation: pulse 1.5s ease-in-out infinite;
}
```

### Ponto BÔNUS de Acessibilidade WCAG na WorldSkills!
Algumas pessoas têm sensibilidade a movimento. Adicionar este bloco no final do CSS desliga animações automaticamente quando o sistema operacional pede menos movimento:
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 4. TailwindCSS v4 — Seu primeiro contato!

Você já sabe Flexbox e Grid no CSS puro — então você **já sabe 80% do Tailwind**, porque as classes são só abreviações!

| CSS Puro | TailwindCSS v4 |
| :--- | :--- |
| `display: flex; justify-content: space-between; align-items: center;` | `flex justify-between items-center` |
| `display: grid; grid-template-columns: 1fr; gap: 24px;` | `grid grid-cols-1 gap-6` |
| `@media (min-width: 768px) { grid-template-columns: repeat(3, 1fr); }` | `md:grid-cols-3` |
| `padding: 24px; border-radius: 12px; background: white;` | `p-6 rounded-xl bg-white` |
| `transition: transform 0.2s; :hover { transform: translateY(-4px); }` | `transition hover:-translate-y-1` |
| `margin-top: auto;` | `mt-auto` |

> **Nota sobre Offline:** Hoje vamos usar o script CDN do Tailwind v4 só para você testar rápido em 1 arquivo HTML. Na **Semana 3 (com Vite)**, vamos instalar o Tailwind v4 localmente via `npm` para funcionar **100% offline na prova**!

---

## 5. Gimp na WorldSkills (Os 4 comandos de 5 minutos)

Na prova, a Seção 3 exige **otimizar imagens para web** (imagens de 4MB derrubam a nota de performance!). Se o Gimp estiver no seu PC, pratique estes 4 atalhos rápidos:
1. **Redimensionar (`Image → Scale Image`):** banner Hero no máximo `1600px` de largura; card no máximo `800px`.
2. **Cortar (`Shift + C` — Crop Tool):** remover bordas sobrando mantendo proporção (`16:9` ou `1:1`).
3. **Exportar otimizado (`Ctrl + Shift + E` — Export As):** salve como **`.webp`** (qualidade `80%`) ou **`.jpg`** (qualidade `80%`). Uma foto de 600KB cai para ~60KB sem perder nitidez!
4. **Fundo transparente:** `Layer → Transparency → Add Alpha Channel`, selecione a cor (`Shift + O`), aperte `Delete` e exporte como **`.png`** ou **`.webp`**.

---

## Agora mão na massa!
Abra o `DESAFIO.md` nesta pasta — hoje temos **Parte A** (CSS Puro: `position` + Animações) e **Parte B** (TailwindCSS v4 na prática)!

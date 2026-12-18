# Aula Dia 2 — CSS Grid & Responsividade Sem Sofrer (Mobile-First)

Você comentou no Dia 1 que estava apanhando para responsividade — **hoje você vai destravar isso de vez!**

---

## 1. As 4 Regras de Ouro da Responsividade (NUNCA mais quebre no celular!)

Se você seguir estas 4 regras, 90% dos bugs de responsividade desaparecem automaticamente:

### Regra 1: NUNCA trave o `body` em `width: 60vw` — use `max-width`!
```css
/* ❌ ERRADO: no celular (375px), 60vw espreme o site em 225px! */
body { width: 60vw; }

/* ✅ CERTO: ocupa 100% no celular, mas trava em 1200px no monitor grande! */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
```

### Regra 2: NUNCA use `height` fixa em seções com texto/cards — use `min-height`!
```css
/* ❌ ERRADO: quando os cards empilham no celular, eles vazam por cima do footer! */
.secao { height: 60vh; }

/* ✅ CERTO: cresce o quanto precisar, sem nunca sobrepor outra seção! */
.secao {
  min-height: 60vh;
  padding: 48px 0;
}
```

### Regra 3: Imagens sempre fluidas!
Coloque isso no seu reset CSS em **todo projeto da WorldSkills**:
```css
img {
  max-width: 100%;
  display: block;
}
```
E para imagens dentro de cards com altura uniforme (sem distorcer/achatar):
```css
.card-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}
```

### Regra 4: Mobile-First com Media Queries (`@media`)
Em vez de fazer tudo para monitor gigante e tentar "enfiar" no celular depois, faça o inverso (**Mobile-First**):
1. Escreva o CSS padrão pensando em **1 coluna (celular: 375px)**.
2. Depois adicione `@media (min-width: ...)` para telas maiores (**tablet** e **desktop**):

```css
/* Padrão: Mobile (1 coluna) */
.kpis {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* Tablet (>= 640px): 2 colunas */
@media (min-width: 640px) {
  .kpis {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop (>= 1024px): 4 colunas */
@media (min-width: 1024px) {
  .kpis {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

> **Dica de Prova (Firefox Dev Edition / Chrome):** Aperte `Ctrl + Shift + M` para ligar o **Modo Design Responsivo** e teste sempre em **375px** (celular), **768px** (tablet) e **1280px** (desktop)!

---

## 2. Flexbox vs CSS Grid — Quando usar cada um?

- **Flexbox (1 dimensão):** perfeito para alinhar itens **em linha OU em coluna** (ex: Navbar, botões lado a lado, alinhar botão no fundo do card).
- **CSS Grid (2 dimensões):** perfeito para **grades com linhas E colunas ao mesmo tempo** (ex: galerias de cards, dashboards com barra lateral + conteúdo principal + rodapé).

> Na prática, você **mistura os dois**! Grid para a estrutura geral/galerias, e Flexbox dentro da navbar e dos cards!

---

## 3. CSS Grid na Prática (Os 4 Comandos que Resolvem 95% das Provas)

### A) Colunas com frações (`fr`) e `repeat()`
`1fr` significa "1 fração do espaço disponível":
```css
.grade {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;        /* 3 colunas iguais */
  /* Mesmo efeito mais curto: */
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
```

### B) Grid Automático Responsivo (sem nem precisar de Media Query!)
Decore esta linha — ela é magia pura na WorldSkills:
```css
.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}
```
O que isso faz? Cria quantas colunas couberem na tela com no mínimo `260px` cada; se não couber, joga automaticamente para a linha de baixo e estica (`1fr`) para preencher tudo!

### C) Card em destaque ocupando 2 colunas (`span`)
```css
@media (min-width: 1024px) {
  .card-destaque {
    grid-column: span 2; /* Ocupa 2 colunas de largura no desktop! */
  }
}
```

### D) Mapa visual da página com `grid-template-areas`
Você literalmente **desenha** o layout do site com palavras!
```css
/* Mobile: 1 coluna empilhada */
.app-layout {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 1fr;
  grid-template-areas:
    "header"
    "sidebar"
    "main"
    "footer";
}

/* Desktop (>= 1024px): Sidebar fixa de 240px à esquerda! */
@media (min-width: 1024px) {
  .app-layout {
    grid-template-columns: 240px 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "header  header"
      "sidebar main"
      "footer  footer";
  }
}

.app-header  { grid-area: header; }
.app-sidebar { grid-area: sidebar; }
.app-main    { grid-area: main; }
.app-footer  { grid-area: footer; }
```

---

## Agora é com você!
Abra o arquivo `DESAFIO.md` nesta mesma pasta e construa o Dashboard Responsivo usando **CSS Grid + Mobile-First**!

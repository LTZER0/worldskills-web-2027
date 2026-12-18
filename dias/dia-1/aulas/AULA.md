# Aula Dia 1 — HTML5 Semântico, Box Model e Flexbox

Leia com calma (leva ~10 minutos) e depois vá direto para o arquivo `DESAFIO.md` nesta mesma pasta.

---

## 1. HTML5 Semântico (Por que NÃO usar só `<div>`?)

Na WorldSkills, o código HTML é avaliado em **Validação W3C**, **SEO** e **Acessibilidade (NVDA)**.
Trocar `<div class="header">` por `<header>` permite que leitores de tela e buscadores entendam a estrutura da página.

| Tag | Para que serve |
| :--- | :--- |
| `<header>` | Cabeçalho do site (logo + navegação) |
| `<nav>` | Bloco principal de links de navegação (use `<ul><li><a href="...">`) |
| `<main>` | Conteúdo principal da página (**apenas 1 por página**) |
| `<section>` | Seção temática dentro do conteúdo (ex: Hero, Trilhas, Contato) |
| `<article>` | Bloco independente/reutilizável (ex: cada **Card**, notícia, produto) |
| `<footer>` | Rodapé do site (copyright, links institucionais) |

**Regra de títulos (Hierarchy):**
- Use **apenas 1 `<h1>`** por página (o título mais importante).
- Nunca pule níveis: `h1` → `h2` (títulos de seção) → `h3` (títulos de cards).

---

## 2. Box Model e `box-sizing: border-box`

Todo elemento HTML é uma caixa composta de dentro para fora por:
1. **Conteúdo** (`width` e `height`)
2. **`padding`** (espaço interno entre o conteúdo e a borda)
3. **`border`** (a borda da caixa)
4. **`margin`** (espaço externo entre uma caixa e outra)

Sem `box-sizing: border-box`, se você der `width: 300px` e `padding: 20px`, a caixa cresce para `340px` e quebra o layout!
Por isso **sempre** colocamos no topo do CSS:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

---

## 3. Flexbox — O Guia Definitivo (2 Eixos)

O segredo do Flexbox: você coloca `display: flex` no **elemento PAI**, e ele passa a controlar o posicionamento dos **FILHOS diretos**.

### Propriedades no PAI (Flex Container)

```css
.container {
  display: flex;              /* Liga o Flexbox */
  flex-direction: row;        /* row (linha - padrão) ou column (coluna) */
  justify-content: center;    /* Alinha no EIXO PRINCIPAL */
  align-items: center;        /* Alinha no EIXO CRUZADO */
  flex-wrap: wrap;            /* Permite quebrar para a linha de baixo no celular! */
  gap: 24px;                  /* Espaço entre os filhos (dispensa margin manual) */
}
```

#### Entendendo os 2 Eixos (nunca mais erre!)
- Quando `flex-direction: row` (padrão):
  - **Eixo Principal (`justify-content`)** = Horizontal (↔ esquerda, centro, direita, pontas)
  - **Eixo Cruzado (`align-items`)** = Vertical (↕ topo, centro, base)
- Quando `flex-direction: column`:
  - **Eixo Principal (`justify-content`)** = Vertical (↕ topo, centro, base)
  - **Eixo Cruzado (`align-items`)** = Horizontal (↔ esquerda, centro, direita)

#### Valores mais usados de `justify-content`:
- `flex-start` → cola no início
- `center` → centraliza tudo
- `flex-end` → cola no final
- `space-between` → joga o primeiro item numa ponta e o último na outra ponta! *(Perfeito para Navbar e Footer!)*

---

### Propriedades nos FILHOS (Flex Items)

#### Truque #1: Cards responsivos automáticos
```css
.card {
  flex: 1 1 280px;
}
```
O que `1 1 280px` significa?
- Primeiro `1` (`flex-grow`): pode crescer para preencher espaço livre igualmente entre os cards.
- Segundo `1` (`flex-shrink`): pode encolher se a tela for menor que 280px.
- `280px` (`flex-basis`): largura mínima ideal antes de quebrar para a linha de baixo (junto com `flex-wrap: wrap` no pai!).

#### Truque #2: Alinhar botão sempre no fundo do Card
Imagine 3 cards lado a lado, onde o Card 2 tem um texto bem maior que os outros. Como deixar os 3 botões alinhados na mesma altura na base?

```css
.card {
  display: flex;
  flex-direction: column;
}

.card .btn {
  margin-top: auto; /* Empurra o botão para o fundo do card! */
}
```

---

## 4. Exemplos Rápidos (Cola de Referência)

### Navbar clássica (Logo na esquerda, links na direita)
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  list-style: none;
}
```

### Seção Hero perfeitamente centralizada
```css
.hero {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 20px;
}
```

Agora abra o arquivo `DESAFIO.md` e mande ver no `index.html` e `style.css`!

# Aula Dia 4 — Validação W3C, SEO & Acessibilidade (WCAG + NVDA)

Na WorldSkills, um site **bonito** que falha no **W3C**, tem **contraste ruim** ou não funciona no **teclado/leitor de tela** perde dezenas de pontos fáceis em *Measurement*. Hoje você vai aprender a auditar e blindar qualquer página!

---

## 1. Validação W3C (Zero erros no HTML e CSS!)

O avaliador joga seu código no **W3C Nu HTML Checker** e **W3C CSS Validator**. Na prova **offline**, fique atento aos **8 erros mais comuns**:

| Erro clássico | ❌ Errado | ✅ Certo |
| :--- | :--- | :--- |
| Falta de idioma | `<html>` | `<html lang="pt-BR">` |
| Caractere `&` solto | `<h2>HTML & CSS</h2>` | `<h2>HTML &amp; CSS</h2>` |
| ID duplicado | `<body id="topo">` e `<header id="topo">` | Cada `id` deve ser **único** na página! |
| Pular nível de título | `<h1>` direto para `<h4>` | Sempre seguir `h1` → `h2` → `h3` (e **um só `<h1>`**!) |
| Imagem sem `alt` | `<img src="foto.jpg">` | `<img src="foto.jpg" alt="Descrição real">` (ou `alt=""` se for puramente decorativa) |
| Elemento interativo errado | `<div onclick="...">Enviar</div>` | `<button type="submit">Enviar</button>` ou `<a href="...">` |
| Atributo/link vazio | `<a href="">Saiba mais</a>` | `<a href="#inscricao">Saiba mais</a>` |
| `<label>` desligado | `<label>Email</label><input type="email">` | `<label for="email">Email</label><input id="email" type="email">` |

> **Dica de Ouro (offline):** No VS Code, passe o mouse nos sublinhados vermelhos e use extensões offline de validação HTML. E nunca coloque `<h2>` vazio ou `<p>` dentro de `<span>` / `<div>` dentro de `<p>`.

---

## 2. SEO Técnico (Aparecer bem no Google + Lighthouse 100!)

Checklist mínimo que garante nota máxima de SEO em qualquer módulo:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Título único, claro e com palavra-chave (50–60 caracteres) -->
  <title>TechSkills Summit 2027 — Inscrição e Trilhas de Tecnologia Web</title>

  <!-- Descrição atrativa para o Google (140–160 caracteres) -->
  <meta name="description" content="Participe do TechSkills Summit 2027: palestras práticas de Front-end, Node.js, Prisma, MySQL e Docker. Inscreva-se gratuitamente.">

  <!-- Open Graph (como o link aparece no WhatsApp / LinkedIn / Discord) -->
  <meta property="og:title" content="TechSkills Summit 2027">
  <meta property="og:description" content="Trilhas práticas de Front-end, Back-end Node.js e Docker com especialistas.">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:image" content="assets/images/hero-summit.jpg">

  <!-- URL canônica (evita conteúdo duplicado) -->
  <link rel="canonical" href="https://techskills2027.example.com/">
</head>
```

### Extra de Ouro (Dados Estruturados JSON-LD):
Ajuda buscadores a exibirem data, local e tipo do evento diretamente no resultado de busca:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "TechSkills Summit 2027",
  "startDate": "2027-01-24T09:00:00-03:00",
  "location": {
    "@type": "Place",
    "name": "Centro de Convenções TechSkills"
  }
}
</script>
```

E também:
- **URLs e links com texto descritivo:** evite `"Clique aqui"`! Prefira `"Ver trilhas do evento"` ou `"Garantir vaga no Summit"`.
- **`<time datetime="2027-01-24">24 de janeiro de 2027</time>`** para datas semânticas.
- **`robots.txt`** e **`sitemap.xml`** na raiz quando o módulo pedir SEO completo.

---

## 3. Acessibilidade WCAG 2.1 AA (Pontos garantidos!)

1. **Contraste de cor mínimo:**
   - Texto normal (`< 18px`): mínimo **4.5:1**.
   - Texto grande (`>= 18px` bold ou `>= 24px`): mínimo **3:1**.
   - **Cuidado com texto branco em cima de imagem:** sempre use `linear-gradient(rgba(15, 23, 42, 0.8), ...)`!
2. **Navegação 100% por teclado:**
   - **NUNCA** faça `outline: none;` sem colocar um `:focus-visible` visível no lugar!
   - Adicione um **Skip Link** como primeiro elemento do `<body>` para quem usa teclado pular direto para o `<main>`:
     ```html
     <a href="#conteudo-principal" class="skip-link">Pular para o conteúdo principal</a>
     ```
3. **Landmarks com nomes claros:**
   - Use `<header>`, `<nav aria-label="Navegação principal">`, `<main id="conteudo-principal">`, `<section aria-labelledby="id-do-h2">`, `<footer>`.
4. **Formulários acessíveis:**
   - Todo `<input>`, `<select>` e `<textarea>` precisa de `<label for="...">` ligado ao `id`.
   - Agrupe opções relacionadas (ex: `radio`/`checkbox`) com `<fieldset>` e `<legend>`.
   - Ligue dicas de preenchimento com `aria-describedby="dica-email"`.
   - Use `autocomplete="name"`, `autocomplete="email"` e `type` corretos!
5. **Ícones/emojis decorativos:**
   - Esconda do leitor de tela com `aria-hidden="true"`.
   - Se um botão tiver **só ícone** (sem texto visível), coloque `aria-label="Abrir menu"` ou similar.
6. **Respeite o movimento do usuário:**
   - `@media (prefers-reduced-motion: reduce)` no CSS.

---

## 4. Testando com NVDA (Guia de 3 Minutos no Windows)

Se você tiver o **NVDA** instalado (gratuito e muito usado na prova):

| Atalho | O que faz |
| :--- | :--- |
| `Ctrl + Alt + N` | Liga o NVDA |
| `Insert + Q` | Desliga o NVDA |
| `Tab` / `Shift + Tab` | Pula de link/botão/campo em campo |
| `H` / `Shift + H` | Pula de título em título (`h1`, `h2`, `h3`...) |
| `D` | Pula entre **landmarks** (`header`, `nav`, `main`, `footer`) |
| `F` | Pula entre campos de formulário |
| `Insert + F7` | Abre a lista de todos os links, títulos e landmarks da página! |

> **Teste rápido sem NVDA:** largue o mouse e tente navegar do topo até enviar o formulário usando **só `Tab`, `Shift + Tab`, `Enter` e `Espaço`**. Se você não enxergar onde está o foco ou não conseguir clicar em algum "botão", o avaliador também não vai conseguir!

---

## Agora é sua vez de ser o avaliador!
Abra o `DESAFIO.md` nesta pasta — você recebeu um site **cheio de bugs de W3C, SEO e WCAG** para consertar!

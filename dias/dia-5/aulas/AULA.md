# Aula Dia 5 — Git CLI Essencial & Estratégia de Prova (Módulo A)

Hoje fechamos a **Fase 1**! Primeiro você vai dominar o **Git no terminal** (item cobrado na prova e essencial para não perder código sob pressão). Depois vai encarar sua primeira **Mini-Prova Cronometrada do Módulo A (Design — 90 min)**!

---

## 1. Git CLI de Sobrevivência na WorldSkills (Os 10 comandos!)

Na prova, muita gente perde pontos (ou trabalho inteiro!) por só saber `git add .` / `commit` / `push`. Domine estes comandos hoje:

| Comando | Para que serve |
| :--- | :--- |
| `git status` | Mostra quais arquivos foram criados, editados ou estão prontos (*staged*). **Rode sempre!** |
| `git diff` | Mostra exatamente o que mudou linha por linha antes de commitar. |
| `git log --oneline --graph --all` | Visualiza o histórico e as branches em formato compacto. |
| `git checkout -b feature/nome` | Cria e já muda para uma **nova branch** (ou `git switch -c feature/nome`). |
| `git switch main` | Volta para a branch principal (`main`). |
| `git merge feature/nome` | Junta as alterações de `feature/nome` dentro da branch onde você está (`main`). |
| `git branch -d feature/nome` | Apaga uma branch já mesclada (deixa o repo limpo!). |
| `git restore arquivo.html` | Desfaz alterações **ainda não commitadas** em um arquivo. |
| `git stash` / `git stash pop` | Guarda mudanças temporariamente na "gaveta" e recupera depois. |
| `git reset --soft HEAD~1` | Desfaz o **último commit** mantendo todo o seu código intacto nos arquivos! |

### Padrão de Commits Semânticos (ponto de organização!)
```bash
git commit -m "feat: adiciona secao de trilhas responsiva"
git commit -m "fix: corrige contraste do botao no hero"
git commit -m "style: ajusta espacamento mobile do header"
git commit -m "docs: atualiza README com instrucoes"
```

### E se der **conflito de merge**? (Não entre em pânico!)
Quando duas branches mexem na mesma linha, o Git marca assim:
```text
<<<<<<< HEAD
<h1>Título da Main</h1>
=======
<h1>Título da Feature</h1>
>>>>>>> feature/titulo
```
Para resolver:
1. Abra o arquivo, **apague os marcadores** (`<<<<<<<`, `=======`, `>>>>>>>`) e deixe só a versão final desejada.
2. Rode:
   ```bash
   git add arquivo.html
   git commit -m "merge: resolve conflito no titulo"
   ```

> **Dica de Ouro (Prova Offline):** Git funciona **100% sem internet**! Mesmo offline, crie branches e faça commits a cada seção pronta — se algo quebrar faltando 20 minutos para acabar a prova, você volta em 2 segundos!

---

## 2. Estratégia para a Mini-Prova do Módulo A (90 minutos)

Divida seu relógio assim para **nunca estourar o tempo**:

1. **0–10 min — Arquitetura & HTML5 Semântico:**
   - `<html lang="pt-BR">`, `<title>`, `<meta name="description">`, Open Graph, `skip-link`.
   - Estruture `<header>`, `<nav aria-label="...">`, `<main id="conteudo-principal">`, `<section aria-labelledby="...">`, `<article>`, `<footer>`.
   - **Já garanta:** um único `<h1>`, hierarquia `h1 → h2 → h3`, `&amp;` escapado, `alt` descritivo em tudo, zero `id` duplicado!
2. **10–45 min — CSS Mobile-First (Flexbox + Grid):**
   - Comece pelas variáveis `:root`, reset e layout **mobile (`375px`)**.
   - Suba para tablet (`640px`/`768px`) e desktop (`1024px+`).
   - Imagens com `width: 100%; height: 190px; object-fit: cover;` + camada `linear-gradient` escura no Hero.
3. **45–65 min — Interatividade, Posicionamento & Polimento:**
   - Header `position: sticky`, badges `position: absolute` (com `relative` + `overflow: hidden` no container da foto), botão topo `position: fixed`.
   - `transition`, `@keyframes` suave e `@media (prefers-reduced-motion: reduce)`.
4. **65–80 min — Formulário Acessível & Feedback:**
   - `<label for>` em todos os campos, `type` e `autocomplete` certos, `<fieldset>`/`<legend>` para `radio`, `aria-describedby` para ajuda, `<button type="submit">` real (NUNCA `<div onclick>`!), `role="status" aria-live="polite"`.
5. **80–90 min — Auditoria Final (Vale Medalha!):**
   - Testar no DevTools em **375px**, **768px** e **1280px** (zero scroll horizontal!).
   - Largar o mouse e apertar **`Tab`** do início ao fim (`skip-link`, links, cards, formulário, botão enviar!).
   - Conferir **zero `&` solto**, **zero `href=""`**, **zero `id` duplicado** e **contraste >= 4.5:1** (incluindo o `<footer>`!).

---

## Agora é hora de provar tudo da Fase 1!
Abra o `DESAFIO.md` nesta pasta, ligue um cronômetro e boa Mini-Prova!

# Desafio Dia 6 — Mini-Sistema: Gestor de Competidores TechSkills 2027

**Onde programar:** Edite `desafio.js` **nesta pasta (`aulas/`)**.  
**Como executar:** No terminal (dentro de `dias/dia-6/aulas/`), rode:
```bash
node desafio.js
```
**Regra de ouro:** Só abra `../resposta/` depois de fazer rodar em `aulas/`!

---

## Parte 1 — POO com Herança (`extends` / `super`) e Encapsulamento

1. **Classe `Pessoa`:**
   - `constructor(nome, email)`
   - Método `apresentar()` retornando `"{nome} ({email})"`.

2. **Classe `Competidor extends Pessoa`:**
   - Campo privado `#notas = []`.
   - `constructor(nome, email, modalidade)` chamando `super(nome, email)`.
   - Método `adicionarNota(valor)`:
     - Valida se `valor` é número entre `0` e `100`; se não for, lança `new Error(...)`.
     - Adiciona em `this.#notas`.
   - Getter `get media()`:
     - Retorna `0` se ainda não houver notas.
     - Calcula com `.reduce()` e retorna com 2 casas decimais (`Number((...).toFixed(2))`).
   - Método `aprovado()`: retorna `true` se `this.media >= 70`, senão `false`.
   - Método `apresentar()`: sobrescreve usando `super.apresentar()`, adicionando modalidade e média!

3. **Classe `CompetidorInternacional extends Competidor`:**
   - `constructor(nome, email, modalidade, pais)` chamando `super(nome, email, modalidade)`.
   - Método `apresentar()`: sobrescreve usando `super.apresentar()`, incluindo o país (ex: `[Japão]`).

4. **Classe `Avaliador extends Pessoa`:**
   - `constructor(nome, email, especialidade)` chamando `super(nome, email)`.
   - Método `avaliar(competidor, nota)`:
     - Verifica se `competidor instanceof Competidor` (se não, lança `new Error(...)`).
     - Chama `competidor.adicionarNota(nota)`.
     - Retorna string de confirmação usando template literal.
   - Método `apresentar()`: sobrescreve usando `super.apresentar()` e incluindo a especialidade.

---

## Parte 2 — JavaScript Moderno (Arrays + Desestruturação + Spread)

Usando a lista de 5 competidores (já preparada em `desafio.js`) e as notas lançadas pelo avaliador:

1. **`.map()` + desestruturação:** gere `resumo`, um array de objetos `{ nome, modalidade, media, aprovado }`.
2. **`.filter()`:** gere `aprovados` contendo apenas competidores com `aprovado() === true`.
3. **`.find()` + `?.` / `??`:** crie a função `buscarPorEmail(lista, email)` que retorna o nome do competidor encontrado ou `"Competidor não encontrado"`.
4. **`.reduce()`:** calcule `mediaGeral` da competição (cuidando de lista vazia!).
5. **Spread + `.sort()`:** gere `podio` com os **3 maiores** competidores usando `[...competidores].sort(...)` + `.slice(0, 3)` — **sem mutar o array `competidores` original!**
6. **Teste de proteção:** use `try / catch` para testar `avaliador.avaliar(ana, 150)` e provar que sua validação impede notas inválidas!
7. **Função com parâmetro padrão + rest:** crie `exibirRelatorio({ titulo = "Relatório TechSkills 2027", ...dados })` para imprimir os resultados organizados no console.

---

## Critérios de Avaliação (*Measurement* + *Judgement*)
- Zero uso de `var` (apenas `const` / `let`).
- Uso correto de `extends`, `super(...)`, `super.apresentar()`, `#notas` privado e `instanceof`.
- Uso correto de `.map()`, `.filter()`, `.find()`, `.reduce()`, `[...].sort()`, desestruturação, `?.` e `??`.
- Array original `competidores` **não** é mutado pelo ranking.
- `node desafio.js` executa sem erros e exibe uma saída clara e legível no terminal.

---

## Como entregar para eu corrigir

```bash
git add .
git commit -m "feat: conclui desafio dia 6 - JS Moderno e POO"
git push
```
Depois me avise: **"Subi o dia 6, pode corrigir!"**

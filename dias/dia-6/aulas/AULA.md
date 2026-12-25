# Aula Dia 6 — JavaScript Moderno (ES6+) & POO com Herança (`extends`/`super`)

Chegamos no **JavaScript**! Daqui pra frente tudo ganha vida: DOM (Dia 7), Back-end Node.js (Fase 2) e React (Fase 3). Dominar **ES6+** e **POO** hoje vai te economizar horas na prova!

> **Como rodar seu código:** no terminal, dentro da pasta `dias/dia-6/aulas/`, execute `node desafio.js`.

---

## 1. JavaScript Moderno (ES6+) — O Kit que Resolve 90% da Prova

### A) `const`, `let`, Arrow Functions e Template Literals
- Use **`const`** por padrão; **`let`** só quando o valor for mudar; **nunca `var`**.
```js
const nome = "Ana";
const saudacao = (pessoa) => `Olá, ${pessoa}!`; // template literal + arrow function
console.log(saudacao(nome)); // "Olá, Ana!"
```

### B) Desestruturação e Spread/Rest (`...`)
```js
const competidor = { nome: "Lucas", modalidade: "Web", pais: "Brasil" };

// Desestruturação de objeto (com valor padrão!)
const { nome, modalidade, nivel = "Pleno" } = competidor;

// Spread: cria CÓPIA sem estragar o original!
const copia = { ...competidor, pontos: 95 };
const nums = [10, 30, 20];
const ordenados = [...nums].sort((a, b) => b - a); // nums continua [10, 30, 20]!

// Rest: agrupa o que sobrou
const [primeiro, ...resto] = ordenados; // primeiro = 30, resto = [20, 10]
```

### C) Optional Chaining (`?.`) e Nullish Coalescing (`??`)
Evita o clássico erro `Cannot read properties of undefined`:
```js
const encontrado = competidores.find((c) => c.email === "naoexiste@mail.com");
console.log(encontrado?.nome ?? "Competidor não encontrado");
```

### D) Os 5 Métodos de Array Obrigatórios
```js
const alunos = [
  { nome: "Ana", nota: 88 },
  { nome: "Bruno", nota: 62 },
  { nome: "Carla", nota: 95 },
];

// 1. .map() -> transforma cada item em um novo array (mesmo tamanho)
const nomes = alunos.map(({ nome }) => nome); // ["Ana", "Bruno", "Carla"]

// 2. .filter() -> filtra apenas quem passa na condição
const aprovados = alunos.filter(({ nota }) => nota >= 70); // Ana e Carla

// 3. .find() -> retorna o PRIMEIRO item que bate (ou undefined)
const carla = alunos.find(({ nome }) => nome === "Carla");

// 4. .reduce() -> reduz a lista para um único valor (soma, média, etc.)
const soma = alunos.reduce((acc, { nota }) => acc + nota, 0);
const media = alunos.length ? soma / alunos.length : 0;

// 5. .sort() -> SEMPRE copie com [...array] antes para não mutar o original!
const ranking = [...alunos].sort((a, b) => b.nota - a.nota);
```

---

## 2. POO em JavaScript — Classes, Herança & Encapsulamento

### A) Classe base e campo privado (`#`)
```js
class Pessoa {
  #cpf; // campo privado: só pode ser acessado DENTRO da classe!

  constructor(nome, email, cpf = null) {
    this.nome = nome;
    this.email = email;
    this.#cpf = cpf;
  }

  apresentar() {
    return `${this.nome} (${this.email})`;
  }
}
```

### B) Herança com `extends` e `super`
- `extends Pessoa` diz: *"Competidor é uma Pessoa (herda tudo dela)"*.
- **`super(...)`** no `constructor` **chama o construtor da classe pai** — **obrigatório antes de usar `this`!**
- **`super.metodo()`** reaproveita o método do pai para estender o comportamento (**polimorfismo**).
- **`get media()`** cria uma propriedade calculada (você lê `comp.media`, sem parênteses!).

```js
class Competidor extends Pessoa {
  #notas = []; // privado! Ninguém de fora faz comp.#notas.push(999)

  constructor(nome, email, modalidade) {
    super(nome, email); // chama constructor de Pessoa!
    this.modalidade = modalidade;
  }

  adicionarNota(valor) {
    if (typeof valor !== "number" || valor < 0 || valor > 100) {
      throw new Error("A nota deve ser um número entre 0 e 100.");
    }
    this.#notas.push(valor);
  }

  get media() {
    if (this.#notas.length === 0) return 0;
    const total = this.#notas.reduce((acc, nota) => acc + nota, 0);
    return Number((total / this.#notas.length).toFixed(2));
  }

  // Sobrescreve (polimorfismo) reaproveitando super.apresentar()!
  apresentar() {
    return `${super.apresentar()} — Competidor de ${this.modalidade}`;
  }
}
```

### C) Verificando tipo com `instanceof`
```js
const ana = new Competidor("Ana", "ana@tech.com", "Tecnologia Web");
console.log(ana instanceof Competidor); // true
console.log(ana instanceof Pessoa);     // true! (porque herda de Pessoa)
```

---

## Erros Clássicos em Provas (Evite!)
1. Esquecer **`super(...)`** antes de escrever `this.algo = ...` na subclasse (`ReferenceError`).
2. Usar `.sort()` direto no array original em vez de `[...lista].sort(...)`.
3. Esquecer de checar `length === 0` antes de dividir no cálculo de média (`NaN`).
4. Escrever `valor >= 0 || valor <= 100` em vez de `&&` na validação (cuidado com lógica booleana!).

---

## Bora codar!
Abra o `DESAFIO.md` e complete o arquivo `desafio.js` nesta pasta — rode com **`node desafio.js`** para ver tudo funcionando!

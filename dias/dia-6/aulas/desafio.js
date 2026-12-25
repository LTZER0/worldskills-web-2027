// Desafio Dia 6 — Gestor de Competidores TechSkills 2027
// Execute no terminal com: node desafio.js

// TODO 1: Crie a classe Pessoa (nome, email, apresentar())

class Pessoa {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
  }

  apresentar() {
    if (this.nome !== null && this.nome !== undefined && this.email !== null && this.email !== undefined) {
      return `Ola ${this.nome} do email ${this.email}`
    } else {
      return `Falta credenciais...`
    }
  }
}

// TODO 2: Crie a classe Competidor extends Pessoa
// - campo privado #notas = []
// - adicionarNota(valor) validando 0 a 100
// - getter media (com .reduce() e tratamento para array vazio)
// - aprovado() (media >= 70)
// - apresentar() usando super.apresentar()

class Competidor extends Pessoa {
  #notas = []

  constructor(nome, email, modalidade) {
    super(nome, email)
    this.modalidade = modalidade
  }

  adicionarNota(valor) {
    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0 || valor > 100) {
      throw new Error("A nota precisa ser um número entre 0 e 100");
    }
    this.#notas.push(valor);
  }

  get Notas() {
    return [...this.#notas]
  }

  get media() {
    if (this.#notas.length <= 0) {
      return 0
    } else {
      const soma = this.#notas.reduce((total, nota) => (total + nota), 0) 
      return Number((soma / this.#notas.length).toFixed(2))  
    }
  }

  aprovado() {
    return this.media >= 70
  }

  apresentar() {
    super.apresentar() 
    return `${super.apresentar()} \nModalidade: ${this.modalidade} \nNotas: ${this.#notas.join(", ")} \nMédia: ${this.media} \nStatus: ${this.aprovado() ? "Aprovado" : "Reprovado"}`
  }
}

// TODO 3: Crie a classe CompetidorInternacional extends Competidor
// - propriedade pais
// - apresentar() usando super.apresentar()

class CompetidorInternacional extends Competidor {
  #pais;

  constructor(nome, email, modalidade, pais) {
    super(nome, email, modalidade)
    this.#pais = pais
  }

  get Pais() {
    return this.#pais
  }

  apresentar() {
    return `${super.apresentar()} \nPais: ${this.#pais}`
  }
}

// TODO 4: Crie a classe Avaliador extends Pessoa
// - propriedade especialidade
// - avaliar(competidor, nota) checando instanceof Competidor
// - apresentar() usando super.apresentar()

class Avaliador extends Pessoa {
  constructor(nome, email, especialidade) {
    super(nome, email)
    this.especialidade = especialidade
  }

  avaliar(competidor, nota) {
    if (competidor instanceof Competidor) {
      competidor.adicionarNota(nota)
    }
  }
  
  apresentar() {
    return `${super.apresentar()} \nEspecialidade: ${this.especialidade}`;
  }
}

// TODO 5: Descomente e teste depois de implementar as classes!

const avaliador = new Avaliador("Marina Costa", "marina@techskills.br", "Tecnologia Web");

const competidores = [
  new Competidor("Ana Ribeiro", "ana@techskills.br", "Tecnologia Web"),
  new Competidor("Lucas Ferreira", "lucas@techskills.br", "Tecnologia Web"),
  new Competidor("Bruno Lima", "bruno@techskills.br", "Cloud Computing"),
  new Competidor("Carla Souza", "carla@techskills.br", "Tecnologia Web"),
  new CompetidorInternacional("Kenji Sato", "kenji@skills.jp", "Tecnologia Web", "Japão"),
];

// Lançando notas via avaliador
avaliador.avaliar(competidores[0], 92);
avaliador.avaliar(competidores[0], 86);
avaliador.avaliar(competidores[1], 78);
avaliador.avaliar(competidores[1], 74);
avaliador.avaliar(competidores[2], 60);
avaliador.avaliar(competidores[2], 58);
avaliador.avaliar(competidores[3], 88);
avaliador.avaliar(competidores[3], 94);
avaliador.avaliar(competidores[4], 96);
avaliador.avaliar(competidores[4], 90);

console.log(avaliador.apresentar());
console.log("\n--- Competidores ---");

competidores.forEach((competidor) => {
  console.log(competidor.apresentar());
  console.log("--------------------");
});

// TODO 6: Parte 2 — .map(), .filter(), .find() + ?. / ??, .reduce(), [...].sort() + .slice(0, 3)

// TODO 7: Teste try/catch com nota inválida (ex: 150) e função exibirRelatorio({ titulo = ..., ...dados })

// TREINO PARA A AULA.
/*
const apresentar = (nome, idade) => `Meu nome é ${nome} e eu tenho ${idade} anos`;

console.log(apresentar("Lucas", 17))
console.log(apresentar("Maria", 14))

class jogo {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }

  apresentar() {

    if ( this.preco <= 0 ) {
      return `O Jogo ${this.nome} é Gratis`
    } else {
      return `O Jogo ${this.nome} custa ${this.preco} Reais`
    }
  }
}

const minecraft = new jogo("Minecraft", 100);
const Free_Fire = new jogo("Free Fire", -10)

console.log(Free_Fire.apresentar());

const alunos = [
  {nome: "Lucas", nota: 90},
  {nome: "Julia", nota: 80},
  {nome: "Maria", nota: 50},
  {nome: "Luiz", nota: 60},
  {nome: "Joa", nota: 70},
  {nome: "Pedro", nota: 30},
  {nome: "Diego", nota: 40},
  {nome: "Marcos", nota: 80},
  {nome: "Renan", nota: 87},
  {nome: "BEBEL", nota: 70},
  {nome: "LUKAO", nota: 77},
]

const nomes = alunos.map((aluno) => aluno.nome)
const notas = alunos.map((nota) => nota.nota)

console.log(nomes);
console.log(notas)

const aprovados = alunos.filter((aluno) => aluno.nota >= 70)

console.log(aprovados);

const lucas = alunos.find((lucas) => lucas.nome == "Lucas")

console.log(lucas);

const Julia = alunos.find((julia) => julia.nome === "Julia")
console.log(Julia?.nome ?? "NAO ENCONTRADO");

const soma = alunos.reduce((total, aluno) => total + aluno.nota, 0)
console.log(soma);

const ranking = [...alunos].sort((a, b) => b.nota - a.nota)
console.log(ranking);

*/
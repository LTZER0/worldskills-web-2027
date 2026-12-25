// Gabarito Dia 6 — Gestor de Competidores TechSkills 2027
// Execute com: node desafio.js

class Pessoa {
  constructor(nome, email) {
    this.nome = nome;
    this.email = email;
  }

  apresentar() {
    return `${this.nome} (${this.email})`;
  }
}

class Competidor extends Pessoa {
  #notas = [];

  constructor(nome, email, modalidade) {
    super(nome, email);
    this.modalidade = modalidade;
  }

  adicionarNota(valor) {
    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0 || valor > 100) {
      throw new Error(`Nota inválida (${valor}). Informe um número entre 0 e 100.`);
    }
    this.#notas.push(valor);
  }

  get media() {
    if (this.#notas.length === 0) return 0;
    const total = this.#notas.reduce((acc, nota) => acc + nota, 0);
    return Number((total / this.#notas.length).toFixed(2));
  }

  aprovado() {
    return this.media >= 70;
  }

  apresentar() {
    return `${super.apresentar()} — ${this.modalidade} | Média: ${this.media}`;
  }
}

class CompetidorInternacional extends Competidor {
  constructor(nome, email, modalidade, pais) {
    super(nome, email, modalidade);
    this.pais = pais;
  }

  apresentar() {
    return `[${this.pais}] ${super.apresentar()}`;
  }
}

class Avaliador extends Pessoa {
  constructor(nome, email, especialidade) {
    super(nome, email);
    this.especialidade = especialidade;
  }

  avaliar(competidor, nota) {
    if (!(competidor instanceof Competidor)) {
      throw new Error("Apenas instâncias de Competidor podem receber notas.");
    }
    competidor.adicionarNota(nota);
    return `${this.nome} atribuiu nota ${nota} para ${competidor.nome}.`;
  }

  apresentar() {
    return `${super.apresentar()} — Avaliador(a) de ${this.especialidade}`;
  }
}

// --- Execução e Dados ---
const avaliador = new Avaliador("Marina Costa", "marina@techskills.br", "Tecnologia Web");

const competidores = [
  new Competidor("Ana Ribeiro", "ana@techskills.br", "Tecnologia Web"),
  new Competidor("Lucas Ferreira", "lucas@techskills.br", "Tecnologia Web"),
  new Competidor("Bruno Lima", "bruno@techskills.br", "Cloud Computing"),
  new Competidor("Carla Souza", "carla@techskills.br", "Tecnologia Web"),
  new CompetidorInternacional("Kenji Sato", "kenji@skills.jp", "Tecnologia Web", "Japão"),
];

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

// --- Parte 2: JavaScript Moderno ---
const resumo = competidores.map((c) => {
  const { nome, modalidade, media } = c;
  return { nome, modalidade, media, aprovado: c.aprovado() };
});

const aprovados = competidores.filter((c) => c.aprovado());

const buscarPorEmail = (lista, email) => {
  const encontrado = lista.find((c) => c.email === email);
  return encontrado?.nome ?? "Competidor não encontrado";
};

const calcularMediaGeral = (lista) => {
  if (lista.length === 0) return 0;
  const soma = lista.reduce((acc, { media }) => acc + media, 0);
  return Number((soma / lista.length).toFixed(2));
};

const mediaGeral = calcularMediaGeral(competidores);

// Spread evita mutar o array original!
const podio = [...competidores]
  .sort((a, b) => b.media - a.media)
  .slice(0, 3);

const exibirRelatorio = ({ titulo = "Relatório TechSkills 2027", ...dados }) => {
  console.log(`\n=== ${titulo} ===`);
  console.log("Avaliador(a):", dados.avaliador.apresentar());
  console.log("\nResumo:");
  console.table(dados.resumo);
  console.log(`Aprovados: ${dados.aprovados.length}/${dados.total}`);
  console.log(`Média Geral: ${dados.mediaGeral}`);
  console.log("\nPódio Top 3:");
  dados.podio.forEach((comp, index) => {
    console.log(`  ${index + 1}º lugar — ${comp.apresentar()}`);
  });
};

exibirRelatorio({
  avaliador,
  resumo,
  aprovados,
  total: competidores.length,
  mediaGeral,
  podio,
});

console.log("\nBuscas:");
console.log("  Existente:", buscarPorEmail(competidores, "kenji@skills.jp"));
console.log("  Inexistente:", buscarPorEmail(competidores, "ninguem@skills.br"));

console.log("\nVerificando se array original permanece intacto:");
console.log("  Primeiro item original:", competidores[0].nome);

console.log("\nTeste de validação (nota 150):");
try {
  avaliador.avaliar(competidores[0], 150);
} catch (erro) {
  console.log("  Erro capturado corretamente:", erro.message);
}

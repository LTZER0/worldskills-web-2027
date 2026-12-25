# Notas do Avaliador — Dia 6 (JS Moderno & POO com Herança)

Veja os pontos que diferenciam uma solução nota máxima:

1. **Encapsulamento real com `#notas`:**
   - Impede que código externo altere diretamente as notas (`competidor.#notas.push(999)` gera erro de sintaxe). Toda inserção passa pela validação em `adicionarNota(valor)`.
   - Atenção ao `Number.isNaN(valor)`: em JS, `typeof NaN === "number"`, então checar `Number.isNaN` fecha uma brecha clássica!
2. **Herança limpa com `extends` e `super`:**
   - `Competidor` e `Avaliador` herdam de `Pessoa`; `CompetidorInternacional` herda de `Competidor` (herança em **3 níveis**!).
   - Todos reaproveitam `super.apresentar()` em vez de duplicar formatação.
3. **`instanceof` no método `avaliar()`:**
   - Garante em tempo de execução que só um `Competidor` (ou `CompetidorInternacional`, pois também é `instanceof Competidor`!) possa receber notas.
4. **Imutabilidade no Ranking:**
   - `[...competidores].sort((a, b) => b.media - a.media).slice(0, 3)` cria uma cópia antes de ordenar — por isso `competidores[0].nome` continua sendo `"Ana Ribeiro"`!
5. **Segurança contra `undefined` e divisão por zero:**
   - `encontrado?.nome ?? "Competidor não encontrado"` evita crash quando a busca não encontra resultado.
   - `if (lista.length === 0) return 0;` evita `NaN` tanto em `get media()` quanto em `calcularMediaGeral()`.
6. **ES6+ idiomático:**
   - Zero `var`, desestruturação com default (`titulo = "Relatório TechSkills 2027"`), rest (`...dados`), template literals e `console.table()` para debug rápido no terminal!

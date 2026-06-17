// =========================
// DADOS (5 alunos)
// =========================
let alunos = [
  { matricula: 101, nome: "Ana", nota: 8.5 },
  { matricula: 102, nome: "Bruno", nota: 6.0 },
  { matricula: 103, nome: "Carla", nota: 9.2 },
  { matricula: 104, nome: "Diego", nota: 4.5 },
  { matricula: 105, nome: "Eva", nota: 7.8 }
];

// =========================
// LISTAR ALUNOS
// =========================
function listarAlunos(lista) {
  console.log("\n--- LISTA DE ALUNOS ---");
  lista.forEach(a => {
    console.log(`${a.matricula} - ${a.nome} - Nota: ${a.nota}`);
  });
}

// =========================
// SELECTION SORT (maior nota -> menor)
// =========================
function ordenarPorNota(lista) {
  for (let i = 0; i < lista.length; i++) {
    let maior = i;

    for (let j = i + 1; j < lista.length; j++) {
      if (lista[j].nota > lista[maior].nota) {
        maior = j;
      }
    }

    let temp = lista[i];
    lista[i] = lista[maior];
    lista[maior] = temp;
  }

  return lista;
}

// =========================
// BUSCA BINÁRIA (por matrícula)
// =========================
function buscaBinaria(lista, matricula) {
  let inicio = 0;
  let fim = lista.length - 1;

  while (inicio <= fim) {
    let meio = Math.floor((inicio + fim) / 2);

    if (lista[meio].matricula === matricula) {
      return lista[meio];
    }

    if (lista[meio].matricula < matricula) {
      inicio = meio + 1;
    } else {
      fim = meio - 1;
    }
  }

  return null;
}

// =========================
// EXECUÇÃO
// =========================

// listar original
listarAlunos(alunos);

// ordenar por nota
let ordenados = ordenarPorNota([...alunos]);
console.log("\n--- ORDENADOS POR NOTA ---");
listarAlunos(ordenados);

// busca
let resultado = buscaBinaria(alunos, 103);

console.log("\n--- BUSCA BINÁRIA ---");
if (resultado) {
  console.log("Encontrado:", resultado);
} else {
  console.log("Aluno não encontrado");
}
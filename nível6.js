//20 - Pesquisa de produto 🛒
let produtos = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Leite",
    "Café",
    "Açúcar"
];

// 1. Verificar se "Café" existe
console.log("Café existe?", produtos.includes("Café"));

// 2. Descobrir a posição do Café
console.log("Posição do Café:", produtos.indexOf("Café"));

// 3. Criar uma cópia parcial
let copia = produtos.slice(1, 4);
console.log("Cópia parcial:", copia);

// 4. Remover "Leite"
produtos.splice(3, 1);
console.log("Lista sem Leite:", produtos);

// 5. Transformar a lista em texto
let texto = produtos.join(", ");
console.log("Lista em texto:", texto);

//21 - Organizando uma lista

let nomes = [
    "Isa",
    "Lari",
    "Anna",
    "Bia",
    "Maria",
    "Mika",
    "Carol",
    "Gi"
];

// 1. Exibir lista original
console.log("Lista original:", nomes);

// 2. Ordenar
nomes.sort();
console.log("Ordenada:", nomes);

// 3. Inverter
nomes.reverse();
console.log("Invertida:", nomes);

// 4. Transformar em string
let resultado = nomes.join(" - ");

console.log("Resultado final:", resultado);

//22 - Desafio playlist
// Desafio — Playlist 🎵

let playlist = [
    "A música 1",
    "A música 2",
    "A música 3",
    "A música 4",
    "A música 5",
    "A música 6",
    "A música 7",
    "A música 8"
];

// Verificar se uma música existe
console.log(
    "A música 3 está na playlist?",
    playlist.includes("A música 3")
);

// Descobrir a posição
console.log(
    "Posição da música:",
    playlist.indexOf("A música 3")
);

// Criar uma seleção de músicas
let selecao = playlist.slice(2, 5);
console.log("Seleção:", selecao);

// Remover uma música
playlist.splice(4, 1);
console.log("Playlist após remover:", playlist);

// Ordenar
playlist.sort();
console.log("Playlist ordenada:", playlist);

// Inverter
playlist.reverse();
console.log("Playlist invertida:", playlist);

// Exibir como texto
let playlistFinal = playlist.join(" | ");

console.log("Playlist final:", playlistFinal);

//desafio final

let alunos = [
    "Bia",
    "Yago",
    "Katherine",
    "Lucas",
    "Mariana",
    "Maria Clara",
    "Yan",
    "Pedro",
    "Igor",
    "Juliana"
];

// 1 - Verificar se um aluno existe
console.log("1 - Aluno existe?");
console.log(alunos.includes("Bia"));

// 2 - Encontrar posição de um aluno
console.log("\n2 - Posição do aluno:");
console.log(alunos.indexOf("Yago"));

// 3 - Criar uma parte da lista
console.log("\n3 - Parte da lista:");
let parteLista = alunos.slice(2, 5);
console.log(parteLista);

// 4 - Remover aluno
console.log("\n4 - Removendo aluno:");
alunos.splice(3, 1);
console.log(alunos);

// 5 - Inserir aluno
console.log("\n5 - Inserindo aluno:");
alunos.splice(2, 0, "Mariana");
console.log(alunos);

// 6 - Ordenar alunos
console.log("\n6 - Lista ordenada:");
alunos.sort();
console.log(alunos);

// 7 - Inverter lista
console.log("\n7 - Lista invertida:");
alunos.reverse();
console.log(alunos);

// 8 - Exibir lista como texto
console.log("\n8 - Lista como texto:");
console.log(alunos.join(", "));
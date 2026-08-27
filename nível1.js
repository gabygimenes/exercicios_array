//ex1 - includes
const frutas = ["Banana", "Maçã","Abacaxi","Limão","Morango"];
console.log("Tem banana?", frutas.includes("Banana"));

//ex2 - Verificando uma linguagem
let linguagens = ["JavaScript", "Python", "Java", "C#", "PHP"];
console.log("Tem java, python e C++?", linguagens.includes("JavaScript","Python","C++"));

//ex3 -  Encontrando a posição
const nomes = ["Gaby","Pamela", "Duda", "Letícia", "Paloma", "Manu"];
console.log("Posição da Gaby:", nomes.indexOf("Gaby"));

//ex4 - Aluno não encontrado
console.log("Posição do Kevin:", nomes.indexOf("Kevin"));

// Com esse método, conseguimos encontrar no nosso array se há ou não a nossa variável, assim como mostrado nos exercícios anteriores
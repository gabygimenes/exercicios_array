//ex 5 - Copiando parte do array
let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga"];
const novasFrutas = frutas.slice(1,4);
console.log ("Array original (intacto):",frutas);
console.log ("Novo array fatiado:" , novasFrutas);

//ex6 -  Primeiros elementos
const nomes = ["Gaby","Pamela", "Duda", "Letícia", "Paloma", "Manu","Kevin","Thiago"];
const novosNomes = nomes.slice(0,3);
console.log ("Array original (intacto):",nomes);
console.log ("Novo array fatiado:" , novosNomes);
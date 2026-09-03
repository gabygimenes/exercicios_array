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

//ex7 - Últimos elementos
const num = ["1","2","3","4","5","6","7","8"];
const novosNum = num.slice(5,8);
console.log ("Array original (intacto):",num);
console.log ("Novo array fatiado:" , novosNum);

//ex8 - slice() não altera o original
const number = ["1","2","3","4","5"];
const novosNumber = number.slice(1,4);
console.log ("Array original (intacto):",number);
console.log ("Novo array fatiado:" , novosNumber);


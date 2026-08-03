const prompt = require('prompt-sync')();

console.log("");
console.log('---- Soma de todos os números ----');
console.log("");

let numero = parseInt(prompt('Digite um número inteiro positivo: '));

console.log("");
console.log('--------------------------------');
console.log("");
   

let soma = 0;

for (let i = 1; i <= numero; i++) {
    soma += i;
}

console.log(`A soma de todos os números de 1 a ${numero} é: ${soma}`);


console.log("");
console.log('--------------------------------');
console.log();

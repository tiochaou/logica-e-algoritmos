const prompt = require('prompt-sync')();

console.log("");
console.log('---- invertendo um vetor ----');
console.log("");

let quantidade = parseInt(prompt('Digite a quantidade de elementos do vetor: '));
console.log("");
console.log('--------------------------------');
console.log("");    

let vetor = [];

for (let i = 0; i < quantidade; i++) {
    let elemento = parseInt(prompt(`Digite o elemento ${i + 1}: `));
    vetor.push(elemento);
}

console.log("Vetor original:", vetor);

let vetorInvertido = [];
for (let i = quantidade - 1; i >= 0; i--) {
    vetorInvertido.push(vetor[i]);
}

console.log("Vetor invertido:", vetorInvertido);

console.log("");
console.log('--------------------------------');
console.log("");


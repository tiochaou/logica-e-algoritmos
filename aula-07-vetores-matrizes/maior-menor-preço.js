const prompt = require('prompt-sync')();

console.log("");
console.log('---- Maior e Menor Preço ----');
console.log("");

let quantidade = parseInt(prompt('Digite a quantidade de produtos: '));

console.log("");
console.log('--------------------------------');
console.log("");    

let maiorPreco = 0;
let menorPreco = Number.MAX_VALUE;  

for (let i = 1; i <= quantidade; i++) {
    let preco = parseFloat(prompt(`Digite o preço do produto ${i}: `));

    if (preco > maiorPreco) {
        maiorPreco = preco;
    }

    if (preco < menorPreco) {
        menorPreco = preco;
    }

}

console.log(`O maior preço é: R$ ${maiorPreco.toFixed(2)}`);
console.log(`O menor preço é: R$ ${menorPreco.toFixed(2)}`);        

console.log("");    
console.log('--------------------------------');
console.log("");
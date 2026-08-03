const prompt=require('prompt-sync')();

console.log('---- Lista de compras ----');
console.log('Digite o nome de 5 itens abaixo ');
console.log("");    

let itens = [];

for (let i = 0; i < 5; i++) {
    itens[i] = prompt(`Digite o nome do  ${i + 1}º item: `);
}
console.log('--------------------------------');
console.log('')
for (let i = 0; i < itens.length; i++) {
    console.log(`O nome do ${i + 1}º item é: ${itens[i]}`);
}


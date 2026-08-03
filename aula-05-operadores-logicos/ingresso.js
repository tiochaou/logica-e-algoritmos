const prompt = require('prompt-sync')();

let idade = parseFloat(prompt("Digite a sua idade: "));

if (idade <= 5 || idade >= 65) {
    console.log("Entrada gratuita");
} else {
    console.log("Valor do ingresso: R$ 10,00");
}

const prompt = require('prompt-sync')();

let nota1 = parseFloat(prompt("Digite a primeira nota: "));
let freq1 = parseFloat(prompt("Digite a frequência: "));

if (nota1 >= 7 && freq1 >= 75) {
    console.log("Aprovado");
} else {
    console.log("Recuperação");
}

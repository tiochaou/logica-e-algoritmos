const prompt = require('prompt-sync')();

let salario = parseFloat(prompt("Digite o seu salário: "));
let fiado = prompt("Você tem um fiador? (sim/não): ").toLowerCase();
let nomeSujo = prompt("Você tem nome sujo no serasa? (sim/não): ").toLowerCase();

if (salario >= 2000 || fiado === "sim" && nomeSujo === "não") {
    console.log("Empréstimo aprovado!");
} else {
    console.log("Empréstimo negado.");
}

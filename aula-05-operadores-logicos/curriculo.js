const prompt = require('prompt-sync')();

let idade = parseFloat(prompt("Digite a sua idade: "));
let pyton = prompt("Você sabe programar em Python? (sim/não): ").toLowerCase();
let java = prompt("Você sabe programar em JavaScript? (sim/não): ").toLowerCase();


if (idade >= 18 && (pyton === "sim" || java === "sim")) {
    console.log("seu curriculo foi aceito ");
} else {
    console.log("seu curriculo foi recusado");

}

    
       

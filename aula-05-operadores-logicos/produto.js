const prompt = require('prompt-sync')();

let estoque = prompt("o produto está em estoque? (sim/não): ").toLowerCase();
if (estoque === "sim") {
    console.log("Produto disponível para compra");
} else {
    console.log("Produto não disponível para compra");
}
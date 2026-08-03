const prompt = require('prompt-sync')();

let valorCompra = parseFloat(prompt("Digite o valor da compra: "));
let vip = prompt("você é VIP? (sim/não): ").toLowerCase();
let cupomDesconto = prompt("Você tem cupom de desconto? (sim/não): ").toLowerCase();
let parcelasatrasadas = prompt("voce tem parcelas atrasadas? (sim/não): ").toLowerCase();

if ( valorCompra >= 500 && (vip === "sim" || cupomDesconto === "sim") && parcelasatrasadas === "nao") {
    console.log("Desconto aplicado!" + (valorCompra * 0.8).toFixed(2));
} else {
    console.log("Desconto não aplicado.");
}

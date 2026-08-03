// Não esquecer de instalar (Para poder simular):
// npm install prompt-sync

const prompt = require('prompt-sync')();

// Desenvolver a codificação do 1º desafio à partir deste ponto

console.log("");
console.log("Dados de Pessoas");
console.log("--------------------------------");
console.log("");


let pessoas = [];


for (let i = 0; i < 3; i++){
console.log("");
console.log("--------------------------------");
console.log(""); 

    let nome = prompt(`Digite o nome da ${i + 1}ª pessoa: `);

console.log("");
console.log("--------------------------------");
console.log("");

    let idade = parseInt(prompt(`Digite a idade da ${i + 1}ª pessoa: `));
    

    
    pessoas.push({ nome, idade });
}

let resposta;


while (true) {
    resposta = prompt("Deseja visualizar os dados? (sim/não)").toLowerCase().trim();
    
    if (resposta === "sim" || resposta === "não" || resposta === "nao") {
        break; 
    } else {
        alert("Resposta inválida! Tente novamente!");
    }
}

if (resposta === "sim") {
    
    for (let i = 0; i < 3; i++) {
        let classificacao = "";
        let idadeAtual = pessoas[i].idade;

        
        if (idadeAtual < 18) {
            classificacao = "Menor de idade";
        } else if (idadeAtual >= 18 && i && idadeAtual <= 59) { // Operador lógico E (&&)
            classificacao = "Maior de idade";
        } else {
            classificacao = "Idoso(a)";
        }

        
        console.log(`--- Pessoa ${i + 1} ---`);
        console.log(`Nome:          ${pessoas[i].nome}`);
        console.log(`Idade:         ${pessoas[i].idade} anos`);
        console.log(`Classificação: ${classificacao}\n`);
    }
} else {
    console.log("Programa finalizado com sucesso!");
}

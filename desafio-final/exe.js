const prompt = require("prompt-sync") ();

// Criamos os vetores vazios para armazenar os dados
let nomes = [];
let idades = [];

// O loop apropriado aqui é o FOR clássico, pois sabemos a quantidade exata (3 pessoas)
for (let i = 0; i < 3; i++) {
    let nome = prompt(`Digite o nome da pessoa ${i + 1}:`);
    // Convertemos a idade para número usando Number()
    let idade = Number(prompt(`Digite a idade de ${nome}:`));
    
    // Armazenando os dados nos vetores
    nomes.push(nome);
    idades.push(idade);
}

// --- ETAPA 2: Confirmação do usuário ---
let resposta;

// O loop apropriado para validação é o WHILE (ou DO...WHILE)
// Ele vai rodar enquanto a resposta NÃO for "sim" E TAMBÉM NÃO for "não"
while (true) {
    resposta = prompt("Deseja visualizar os dados? (sim/não)").toLowerCase().trim();
    
    // Operadores lógicos OU (||) para verificar se a resposta é válida
    if (resposta === "sim" || resposta === "não" || resposta === "nao") {
        break; // Resposta válida! Sai do loop.
    } else {
        alert("Resposta inválida! Tente novamente!");
    }
}

// --- ETAPA 3: Saída condicional ---
if (resposta === "sim") {
    // Usamos um loop FOR para percorrer os vetores e exibir os 3 resultados
    for (let i = 0; i < 3; i++) {
        let classificacao = "";
        let idadeAtual = idades[i];

        // Condicional encadeada para classificação etária
        if (idadeAtual < 18) {
            classificacao = "Menor de idade";
        } else if (idadeAtual >= 18 && i && idadeAtual <= 59) { // Operador lógico E (&&)
            classificacao = "Maior de idade";
        } else {
            classificacao = "Idoso(a)";
        }

        // Exibindo os dados formatados no console
        console.log(`--- Pessoa ${i + 1} ---`);
        console.log(`Nome:          ${nomes[i]}`);
        console.log(`Idade:         ${idadeAtual} anos`);
        console.log(`Classificação: ${classificacao}\n`);
    }
} else {
    console.log("Programa finalizado com sucesso!");
}
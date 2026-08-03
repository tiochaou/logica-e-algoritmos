const prompt = require('prompt-sync')();

let nota = parseInt(prompt('Digite a nota do aluno (0 a 10): '));

let soma = 0;
let contador = 0;

while (nota !== -1) {
	soma += nota;
	contador++;
	nota = Number(prompt('Digite outra nota (0 a 10) ou -1 para encerrar: '));
}

if (contador > 0) {
	let media = soma / contador;
	console.log(`Média das notas: ${media.toFixed(2)}`);
} else {
	console.log("Nenhuma nota foi informada.");
}
const prompt = require('prompt-sync')();

console.log("");
console.log('---- Validação de senha ----');
console.log("");

let senha = prompt('Digite a senha: ');
while (senha !=="1234") {
    console.log('Senha incorreta. Tente novamente.');
    senha = prompt('Digite a senha: ');
}
console.log('Senha correta. Acesso permitido.');

console.log("");
console.log('--------------------------------');
console.log("");    

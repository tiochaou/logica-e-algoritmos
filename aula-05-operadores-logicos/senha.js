const prompt = require('prompt-sync')();

  let usuario = prompt("Digite o nome do usuário: ");
  let senha = prompt("Digite a senha: ");
      console.log("")

  let loginBanco = "geocano"
  let senhaBanco = "123"

         if (usuario === loginBanco && senha === senhaBanco) {
      console.log("Acesso permitido");
              }else {
      console.log("Acesso negado");
}
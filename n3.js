//Nivel 3
console.log("====Nivel 3====");

//15
console.log("Desafio do Escopo de Bloco:");
let segredo;

if (true) {
  segredo = "1234";
}

console.log(segredo); 

//16
console.log("Operador Ternário:");
let estoque = 10;

let mensagem = estoque > 0 ? "Disponível" : "Esgotado";

console.log(mensagem);

//17
console.log("Sistema de Biblioteca:");
let livroDisponivel = true;
let usuarioSemMulta = true;
let idadeUsuario = 20;

if (livroDisponivel && usuarioSemMulta && idadeUsuario >= 18) {
  console.log("Empréstimo Aprovado");
} else {
  console.log("Empréstimo Negado");
}

//18
console.log("Inversão de Lógica:");
let estaBloqueado = false;

let podeEntrar = !estaBloqueado;

console.log(podeEntrar);

//19
console.log("Simulação de Erro:");
let nome = "Ana";
nome = "Beatriz";

//20
console.log("Lógica de Desconto Complexa:");
let precoOriginal = 150;
let cupomValido = true;
let precoFinal;

if (precoOriginal > 100 && cupomValido) {
  precoFinal = precoOriginal * 0.9;
} else {
  precoFinal = precoOriginal;
}

console.log(precoFinal);

//21
console.log("Subdivisão de Problemas:");
let temperatura = 27;
let haPessoas = true;

if (temperatura > 25 && haPessoas) {
  console.log("Ar-condicionado LIGADO");
} else {
  console.log("Ar-condicionado DESLIGADO");
}
//1 Escreva um for que imprima os números de 1 a 10 no console.


for (var i =1;i<=10;i++){
    console.log(`${i}`)
}

//2 Use um for para imprimir apenas os números pares de 0 a 20.

for (var i = 1; i <= 20; i++){
    if (i % 2 == 0) {
        console.log(`${i}`)
    }
}

//3 Faça um for que conte de 10 até 1.

for (var i = 10; i >= 1; i--){
    console.log(`${i}`)
}

//4 Use um for para somar todos os números de 1 a 100 e exibir o resultado final.

var soma = 0

for (var i = 1; i <= 100; i++) {
  soma += i
}

console.log(`A soma de 1 a 100 é: ${soma}`)

/*5 Imprimir elementos de um array:
Dado let frutas = ["maçã", "banana", "uva", "laranja"],
use um for para imprimir todos os itens.*/

var frutas = ["maçã", "banana", "uva", "laranja"]

for (var i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

/* 6 Somar os valores de um array de números:
[3, 7, 10, 2] */


var soma = 0
var numeros= [3, 7, 10, 2]

for (var i = 0; i < numeros.length; i++){
 

console.log(invertida)
   soma+= numeros[i]
}

console.log(`A soma é: ${soma}`)

/* 7 Contar quantos números pares existem no array:
[4, 5, 8, 9, 10, 13, 16]*/

var numeros = [4, 5, 8, 9, 10, 13, 16]
var contador = 0

for (var i = 0; i < numeros.length; i++){
    if (numeros[i] % 2 == 0){
     contador++
    }
}
console.log(`Quantidade de números pares: ${contador}`);


/* 8 imprimir a tabuada de um número (ex: 7):
Use um for para imprimir de 7 x 1 = 7 até 7 x 10 = 70. */

var numero = 7

for (var i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`)
}

/* 9 Inverter uma string usando for:
Exemplo: entrada "JavaScript" → saída "tpircSavaJ"*/

var entrada = "JavaScript"
var invertida = ""

for (var i = entrada.length - 1; i >= 0; i--) {
  invertida += entrada[i];
}


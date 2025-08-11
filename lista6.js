//1) Faça um algoritmo que imprima todos os números ímpares no intervalo entre 1 e 30.

for (var i = 1; i <= 30; i++){
    if (i % 2 == 1) {
        console.log(i)
    } 
    }

//2) Faça um algoritmo que imprima a quantidade de números ímpares no intervalo entre 1 e 30.

var contador = 0
for (var i = 1; i <= 30; i++){
    if (i % 2 == 1) {
        contador++
    }
}

console.log(`Quantidade de números ímpares: ${contador}`);

//3) Faça um algoritmo que imprima a soma dos números ímpares no intervalo entre 1 e 30.

var soma = 0

for (var i = 1; i <= 30; i++){
    if(i % 2 == 1){
        soma += i;
    }
}

console.log(`A soma dos números ímpares de 1 a 30 é: ${soma}`);

//4) Faça um algoritmo que mostre os números pares no intervalo entre 1 e 50.

for (var i = 1; i <= 50; i++){
    if (i % 2 == 0) {
        console.log(i)
    }
}

//5) Faça um algoritmo que mostre a soma dos números pares no intervalo entre 1 e 50.

var soma = 0

for (var i = 1; i <= 50; i++){
    if(i % 2 == 0){
        soma += i;
    }
}

console.log(`A soma dos números pares de 1 a 50 é: ${soma}`);

//6) Faça um algoritmo que mostre a qtde de números pares no intervalo entre 1 e 50.

var contador = 0
for (var i = 1; i <= 50; i++){
    if (i % 2 == 0) {
        contador++
    }
}

console.log(`Quantidade de números pares é: ${contador}`);


/*7) Faça um algoritmo que calcule a tabuada de um número digitado pelo usuário. Por exemplo:
 se o usuário digitar o número 2, o programa deverá exibir a tabuada do 2 da seguinte forma:
2 x 0 = 0
2 x 1 = 2
2 x 2 = 4 
...
2 x 10 = 20*/

var tabuada = parseInt(prompt(`Digite um número para calcularmos a tabuada`))

for (var i = 1; i <= 10; i++) {
  console.log(`${tabuada} x ${i} = ${tabuada * i}`)
}

//8) Faça um algoritmo que imprima a quantidade de números multiplos de 7 intervalo entre 1 e 70.

var contador = 0
for (var i = 1; i <= 70; i++){
    if (i % 7 == 0) {
        contador++
    }
}

console.log(`Quantidade de números multiplos de 7 é: ${contador}`);



/*9) Faça um algoritmo que imprima a quantidade de números pares e a quantidade de números ímpares em
um intervalo digitado pelo usuário. Por exemplo: se o usuário digitar os números 10 e 22, o resultado deverá ser 6.*/

var Um = parseInt(prompt("Digite o primeiro número para o intervalo:"));
var Dois = parseInt(prompt("Digite o segundo número para o intervalo:"));

var pares = 0;
var impares = 0;

for (var i = Um; i <= Dois; i++) {
  if (i % 2 == 0) {
    pares++;
  } else {
    impares++;
  }
}

console.log(`Quantidade de números pares: ${pares}`);
console.log(`Quantidade de números ímpares: ${impares}`);


//10) Faça um algoritmo que imprima a soma dos números multiplos de 11 em um intervalo digitado pelo usuário;

var Um = parseInt(prompt("Digite o primeiro número para o intervalo:"));
var Dois = parseInt(prompt("Digite o segundo número para o intervalo:"));

var soma = 0

for (var i = Um; i <= Dois; i++) {
    if(i % 11 == 0){
        soma += i;
    }
}
console.log(`A soma dos números multiplos de 11 nesse intervalo é: ${soma}`)

/*11) Faça um algoritmo que imprima o somatório de todos os números entre 1 e um valor digitado pelo usuário.
Por exemplo, se o usuário digitar o número 4, o programa deverá calcular o somatório 1 + 2 + 3 + 4 = 10.*/

var numero = parseInt(prompt(`Digite o segundo numero`))

var soma = 0

for( var i = 1; i <= numero; i ++){
    soma += i
}

console.log(`A soma dos números entre 1 a ${numero} é: ${soma}`);

/*1)  Escreva um algoritmo que exiba n vezes uma mensagem digitada pelo usuário. O programa deverá solicitar o número de vezes que deseja
 que a mensagem seja repetida e a mensagem que será exibida repetidamente.*/

let mensagem = prompt("Digite uma mensagem")
let qtdVezes = parseInt(prompt("Digite quantas vezes essa mensagem devera aparecer"))

for(let i = 1;i <= (qtdVezes); i++){
    console.log(`${mensagem}`)
}



//2) Faça um algoritmo que imprima a média dos números pares de um intervalo digitado pelo usuário;
let Um = parseInt(prompt("Digite o primeiro número para o intervalo:"))
let Dois = parseInt(prompt("Digite o segundo número para o intervalo:"))

let pares = 0
let soma = 0

for (let i = Um; i <= Dois; i++) {
    if (i % 2 == 0) {
        pares++
        soma += i    
}
}

let media = soma/pares
console.log(`A média dos números pares é: ${media}`)

//3) Faça um algoritmo que leia a idade de 8 pessoas e exiba quantas pessoas são maiores de idade.
  
let contador = 0 

for(let i = 1; i <= 8; i++){
    let idade = parseInt(prompt(`Digite a idade da pessoa ${i}:`))
    if(idade>=18){
        contador++
    }
}

console.log(`${contador} pessoas são maiores de idade`)


//4) Faça um algoritmo que leia a idade de 8 pessoas e exiba a média das idades.

let conta = 0 
let somaIdades= 0

for(let i = 1; i <= 8; i++){
    let idade = parseInt(prompt(`Digite a idade da pessoa ${i}:`))
        conta++
        somaIdades += idade
    }

    console.log(`A média das idades é ${somaIdades / conta}`)


/*5) Faça um algoritmo que leia 8 números e, ao final, escreva quantos estão entre 0 e
100, quantos estão entre 101 e 200 e quantos são maiores de 200. */
let contUm= 0
let contDois= 0
let contTres = 0

for (let i = 1; i < 8; i++) {
    let numero = parseInt(prompt(`Digite o ${i}º número:`))
    if (numero >= 0 && numero <= 100) {
        contUm++
    } else if (numero >= 101 && numero <= 200) {
        contDois++
    } else if (numero > 200) {
        contTres++
    }
}

console.log(`Números entre 0 e 100: ${contUm}`)
console.log(`Números entre 101 e 200: ${contDois}`)
console.log(`Números maiores que 200: ${contTres}`)



/*6) Escreva um programa que pergunte um número n para o usuário e exiba todos os seus divisores. Exemplo: se o usuário digitar o número 100,
 os seguintes números deverão ser exibidos: 1, 2, 4, 5, 10, 20, 25, 50, 100. */


 let num = parseInt(prompt(`Digite um número`))
for(let i = 1; i <= num; i++) {
    if (num % i == 0) {
        console.log(i)
    }
}



//7) Faça um algoritmo que leia o peso de 8 pessoas e exiba o maior peso.
let maiorPeso = 0

for(let i = 1; i <= 8; i++) {
    let peso = parseInt(prompt(`Digite o ${i}º peso`))
    if (peso > maiorPeso) {
        maiorPeso = peso
    }
}

console.log(`O maior peso é: ${maiorPeso}`)



/*8) Escreva um programa que leia um valor (N) inteiro, digitado pelo usuário e imprima os N primeiros números ímpares. Exemplo: digitando 5, 
o programa deverá exibir os 5 primeiros ímpares (1,3,5,7,9).*/

let nume = parseInt(prompt(`Digite um número`))
let contImpares = 0

for (let i = 1; contImpares < nume; i++) {
    if(i % 2 != 0){
        console.log(i)
        contImpares++
    }
}


/*9)Escreva um  programa que leia um número inteiro pelo teclado e indique se ele é um número primo.*/

let numero = parseInt(prompt("Digite um número"))

let primo = true

for (let i = 2; i < numero; i++) {
    if (numero % i == 0) {
        primo = false
        break
    }
}

if (primo == true && numero > 1) {
    console.log(`${numero} é um número primo.`)
} else {
    console.log(`${numero} NÃO é um número primo.`)
}
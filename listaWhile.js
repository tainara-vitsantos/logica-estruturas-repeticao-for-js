
/*1)	Faça um programa que leia um conjunto não determinado de valores e mostre o valor lido, seu dobro, seu quadrado e seu cubo.  Finalize a entrada de dados com um valor negativo ou zero.*/

let valor = 1

while (valor > 0) {
  valor = parseFloat(prompt("Digite um valor positivo (ou zero/negativo para encerrar):"));

  if (valor <= 0) {
    console.log("Encerrando o programa")
    break
  }

  let dobro = valor * 2
  let quadrado = valor ** 2
  let cubo = valor ** 3

  console.log(`Valor: ${valor}\nDobro: ${dobro}\nQuadrado: ${quadrado}\nCubo: ${cubo}`)
}

/*2)	Faça um programa que receba uma senha formada de quatro números inteiros, verifique se a senha está correta e, caso não esteja, solicite novamente a senha. Se a senha entrada for a correta, deverá ser apresentada a mensagem “Senha Correta”, caso contrário, “Senha Incorreta”.*/

let senhaCorreta = "1234" 
let senhaDigitada = ""

while (senhaDigitada !== senhaCorreta) {
  senhaDigitada = prompt("Digite a senha de 4 números:")

  if (senhaDigitada == senhaCorreta) {
    alert("Senha Correta")
  } else {
    alert("Senha Incorreta")
  }
}


/*3)	Faça um programa que leia números inteiros maiores que zero. Quando for entrado o número zero, o programa deverá apresentar quantos números foram entrados e a média destes.*/

let contador = 0
let soma = 0
let numero = 0

while (true) {
  numero = parseInt(prompt("Digite um número inteiro maior que zero (0 para sair):"));

  if (numero == 0) {
    break
  }
  else if (numero > 0) {
    contador++
    soma += numero
  } else {
    console.log("Por favor, digite um número inteiro maior que zero ou zero para sair.")
  }
}

if (contador > 0) {
  let media = soma / contador
console.log(`Quantidade de números digitados: ${contador}\nMédia: ${media.toFixed(2)}`)
}
 else {
    console.log(`Nenhum numero válido foi digitado`)
 }



/*4)	O cardápio de uma casa de lanches é dado pela tabela abaixo:

| Código | Produto         | Preço Unitário (R\$) |
| ------ | --------------- | -------------------- |
| 100    | Cachorro quente | R\$ 1,70             |
| 101    | Bauru Simples   | R\$ 2,30             |
| 102    | Bauru com ovo   | R\$ 2,60             |
| 103    | Hamburguer      | R\$ 2,40             |
| 104    | Cheeseburger    | R\$ 2,50             |
| 105    | Refrigerante    | R\$ 1,00             |


Escreva um algoritmo que leia os códigos dos itens adquiridos pelo consumidor e a quantidade, calculando e mostrando o valor a pagar. Não será necessário exibir o produto e o valor, somente o valor final. Para FINALIZAR o pedido, o usuário deverá digitar 0 (ZERO).*/


// Tabela de preços (objeto código: preço)
const cardapio = {
    100: 1.70,
    101: 2.30,
    102: 2.60,
    103: 2.40,
    104: 2.50,
    105: 1.00
  }
  
  let total = 0
  
  while (true) {
    let codigo = parseInt(prompt("Digite o código do produto (0 para finalizar):"))
  
    if (codigo == 0) {
      break
    }
  
    if (!(codigo in cardapio)) {
      console.log("Código inválido! Tente novamente.");
      continue
    }
  
    let quantidade = parseInt(prompt("Digite a quantidade:"))

    if (quantidade <= 0) {
      alert("Quantidade inválida! Tente novamente.")
      continue
    }
  
    total += cardapio[codigo] * quantidade
    break
  }
  
  console.log(`Valor total a pagar: R$ ${total.toFixed(2)}`)
  

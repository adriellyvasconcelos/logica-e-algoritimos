// rodas rpm install prompt-sync

// cImporta o módulo (Para rodar algoritmo no terminal)
const prompt = require('prompt-sync')()

// Título
console.log('--- Tabuada ---')
console.log("")

// Pergunta (Qual tabuada quer gerar)
let numero = number(prompt('Digite um número para gerar a tabuada: '))

// Laço para gerar a tabuada
for (let i = 1; i <= 10; i++){
    console.log(numero + " X " + i + " = " + (numero * i))
}

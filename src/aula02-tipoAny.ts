// AULA 02 Tipo any
// O tipo any serve para dizer que a função, parametro ou método pode receber qualquer coisa.
// Porém, não se utilza o tipo any, somente em último caso!

function showMessage(msg: any){ // aqui o json vai alertar para não usar o tipo any
    return msg
}

//Logo abaixo, é possível ver que a função realmente aceita qualquer coisa
console.log(showMessage([1, 2, 3]))
console.log(showMessage(['Olá', 'Boa tarde']))
console.log(showMessage(1))

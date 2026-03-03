/* eslint-disable */

// AULA 01 type Annotations
// Serve para declarar os tipos de cada variável


// inferencias de tipos: é o quando o TS subentende o tipo que voce está usando.
// ABAIXO É SÓ EXEMPLO, ENTÃO NÃO PRECISA TIPAR VARIAVEIS
// A NÃO SER QUE ELE DÊ O TIPO 'ANY'.

// tipos básicos (aqui ocorre inferencia de tipos)
let nome: string = 'daniel';
let idade: number = 19;
let adulto: boolean = true;
let simbolo: symbol = Symbol('qualquer simbolo');

//tipos arrays
let arrayDeString: Array<string> = ['oi', 'casa', 'comigo'];
let arrayStringDiferente: String[] = ['por', 'favor'];
let arrayDeNumber: Array<number> = [1, 2, 3];
let arrayNumberDiferente: Number[] = [1, 2, 3];

// tipos objetos
let pessoa: {nome: string, idade: number, adulto?: boolean} = { // tudo antes do = é tipagem, não valor
    nome: 'danayro',
    idade: 19
};

//funções
function soma(x: number, y: number): number{   // se eu apagar o number antes das chaves
    return x + y;                              // ele já vai inferir que é tipo numero
}

const soma2: (x: number, y: number) => number = (x, y) => x+y
// acima está uma outra forma de escrever a função.
// após os primeiros parenteses, usa-se a arrow para não conflitar com os dois pontos iniciais
// em seguida do sinal de atribuição '=', tem uma arrowfunction normal. NÃO CONFUNDIR

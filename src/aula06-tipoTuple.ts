// Aula 06 Tipo Tuple
// O tipo tuple é um tipo que cria um array que possui características específicas,
// como fixar o número de elementos ou fixar quais devem ser os tipos deles.

const clientData1: [string, number] = ['Daniel', 19];
const clientData2: [string, number, string] = ['Rayan', 33, 'Santos'];
const clientData3: [string, number, string?] = ['Rayan', 33];
// Acima, como estou usando '?', torno o ultimo elemento string em opcional,
// Portanto, ao não preenchê-lo o TS não avisa nada.

const clientData4: [string, number, ...string[]] = [
  'Sérgio',
  28,
  'resto de um array',
];
// Acima eu declaro que o terceiro elemento deve receber o restante de um array do tipo string

console.log(clientData1);
console.log(clientData2);
console.log(clientData3);
console.log(clientData4);

// Novamente, se eu quiser deixar algum tipo tuple imutável eu utilizo 'readonly'.
const specialClientData: readonly [string, number] = ['Imutável', 77];
console.log(specialClientData);

// Isso funciona para arrays também:

const array1: readonly string[] = ['João', 'Jorge', 'Jaime'];
const array2: ReadonlyArray<number> = [1, 2, 3, 4];

console.log(array1);
console.log(array2);

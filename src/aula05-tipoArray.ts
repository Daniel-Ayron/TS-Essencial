// AULA 05 Tipo Array
// Pode ser escrito como Array<T> ou T[], onde T pode ser um tipo genérico.

// Utilizo spread operator para pegar todo o array em '...args'.
function multiplyArgs(...args: Array<number>): number {
  return args.reduce((ac, value) => ac * value, 1);
}

function concatenateStrings(...args: string[]): string {
  return args.reduce((ac, value) => ac + value);
}

function toUpperCase(...args: string[]): string[] {
  return args.map((value) => value.toUpperCase());
}

const Multiplied = multiplyArgs(2, 4, 5);
const StringsTogether = concatenateStrings('a', 'b', 'c');
const UpperStrings = toUpperCase('a', 'b', 'c');

console.log(Multiplied);
console.log(StringsTogether);
console.log(UpperStrings);

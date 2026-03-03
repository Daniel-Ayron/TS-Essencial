// AULA 15   Funções como tipos

// Funções como Tipo: É a definição do "contrato" de uma função (quais parâmetros ela recebe e o que ela retorna).
// Serve para dar segurança ao usar 'callbacks', garantindo que a função passada seja compatível com o que o código espera.
// Evita o uso de tipos genéricos como 'any' ou 'CallableFunction', que escondem erros de lógica.

type MapStringsCallback = (item: string) => string;

export function mapStrings(array: string[], callbackfn: MapStringsCallback): string[]{
    const newArray: string[] = [];

    for(let i = 0; i < array.length; i++){
        const item = array[i];
        if(item) newArray.push(callbackfn(item));
    }

    return newArray;
}

const abc = ['a', 'b', 'c'];
const abcMapped = mapStrings(abc, (item) => item.toUpperCase())
console.log(abc);
console.log(abcMapped);

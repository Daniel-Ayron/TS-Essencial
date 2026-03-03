// AULA 11  Tipo Union
// O tipo union ocorre quando unimos duas ou mais possibilidades na tipagem de um valor.
// Ao utilzar o operador '|', indicamos que o valor pode receber tal tipo ou outro.

// No caso abaixo, por conta da inteligencia do TS, precisamos blindar
// todas as possibilidades usando checagens (if). Caso contrário, ele poderá atribuir um undefined.
function addOrConcat(
    a: number | string,
    b: number | string
): number | string {
    if (typeof a === 'number' && typeof b === 'number') return a+b;
    return `${a}${b}`
};

console.log(addOrConcat(1, 10));
console.log(addOrConcat('10', '20'));
console.log(addOrConcat(10, '12'))

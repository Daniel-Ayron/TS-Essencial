// AULA 17  Type Assertion (asserção de tipos)
// Type assertion no TypeScript é uma forma de instruir o compilador a tratar
// um valor com um tipo específico. Útil quando você sabe mais sobre o tipo de
// uma variável do que o compilador, geralmente naquelas situações em que a variável
// pode ser possivelmente nula.

/* Recomendado */

// Condicional
const body1 = document.querySelector('body');
if (body1) body1.style.background = 'red';

// Asserção
const body2 = document.querySelector('body') as HTMLBodyElement;
body2.style.background = 'blue';

// Outro Exemplo

const input = document.querySelector('input') as HTMLInputElement;
input.value = 'qualquer coisa';
input.focus();

/* Não Recomendado */

// Non-null (não nulo '!')
const body3 = document.querySelector('body')!;
body3.style.backgroundColor = 'purple';

// 'Retirando' a tipagem e colocando um subtipo
const body4 = document.querySelector('body') as unknown as number;

// AULA 08 Tipo never
// Usamos o tipo never quando queremos indicar que uma função NUNCA irá retornar algo.
// Sendo assim, ela é comumente utilizada em funções que criam erros.

export function createError(): never { // Aqui podemos usar o tipo 'void' sem problemas,
  throw new Error('ERROR ALERT!');     // mas não é o ideal, já que a função NUNCA irá retornar.
}

createError();

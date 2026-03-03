// AULA 04 Tipo Objeto
// Em objetos, para declarar seu tipo não podemos colocar ':object' e nem '{}'.
// Ele ja infere que a const é do tipo objeto, mas ela torna-se um objeto fixo.

const objectA: {
  keyA: string;
  keyB: string;
  keyC?: string; // <- Se eu quiser aumentar o objeto, posso criar uma chave opcional '?'
  [key: string]: unknown; // Ou posso criar um elemento do tipo 'desconhecido' para chamar depois.
} = {
  keyA: 'chave 1',
  keyB: 'chave 2',
  keyC: 'chave opcional',
};

console.log(objectA);

objectA.keyB = 'outro valor';
objectA.keyC = 'colocando outro valor';

// Se eu usar 'reandonly' numa chave, ela torna-se imutavel.

console.log(objectA);

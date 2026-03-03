// AULA 07 Tipo null e undefined
// Apesar de não serem muito comuns, usamos esses tipos principalmente no tratamento de erros
// ou para lidar com comportamentos adversos no código.

// Nesse caso, eu deixo propositalmente o 'x' como undefined para depois tratá-lo.
let x;
if (typeof x === 'undefined') x = 20;
console.log(x * 2);

// Exemplo com função geradora (Factory function)
// Logo abaixo, ao deixar um elemento como opcional, ele pode retornar o tipo dele
// ou 'undefined' caso não seja usado. Isso cria possíveis caminhos para lidar com esse 'retorno'.

export function createPerson(
  firstName: string, // <- Estes são os parâmetros
  lastName?: string,
): {
  firstName: string; // <- Aqui é a tipagem (type Anotation)
  lastName?: string | undefined;
} {
  // <- Só aqui é o retorno da função, NÃO CONFUNDIR!
  return {
    firstName,
    lastName,
  };
}

// EXEMPLOS COM O TIPO NULL

// Abaixo, há um exemplo pouco provável na programação: uma função que não sabe o tipo do parâmetro.
// Nesse caso, posso usar o 'null' como uma consequência de uma condicional, alertando um possível erro.

export function squareOf(x: any) {
  if (typeof x === 'number') return x * x;
  return null;
}

const squareOfTwo = squareOf(2);
const squareOfTwoString = squareOf('2');

// No caso abaixo a minha validação irá resultar em 'Conta inválida'.
// Isso porque na minha função 'squareOf', o typescript já subentende que o resultado será
// nulo se não for um número. Como tentei adicionar uma string, ele retorna nulo e cai na verificação.
if (squareOfTwoString === null) {
  console.log('Conta inválida!');
} else {
  console.log(squareOfTwoString * 100);
}

// AULA 09 Tipo Enum
// Enum é um conjunto de nomes (rótulos) para valores fixos.
// Serve para evitar erros de digitação e deixar o código mais fácil de ler.

// Abaixo temos um enum numérico, que vincula cada nome a um número a partir de 0:
enum Cores {
  VERMELHO, //0  // Se eu quiser, posso alterar os valores iniciais usando '='
  AMARELO, //1   // por exemplo: VERMELHO = 200. Ele irá contar partir do 200.
  VERDE, //2
}

console.log(Cores);
console.log(Cores.VERMELHO); // -> Se eu logar pelo nome, ele irá mostrar o valor realativo.

// Se eu quiser, posso ter um enum de string
enum Cores2 {
  VERMELHO = 'VERMELHO',
  VERDE = 'VERDE',
  AMARELO = 'AMARELO',
}

console.log(Cores2.AMARELO); // Ele vai entender que o valor relacionado agora é uma string, não número.

// *Se eu criar um outro enum com o mesmo nome, ele irá associa-los como um só
// *O TS não alerta se a chamada do enum estiver errada, apenas retorna 'undefined',
//  isso dependendo do caso pode ser um problema.

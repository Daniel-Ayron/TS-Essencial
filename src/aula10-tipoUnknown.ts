// AULA 10  Tipo Unknown
// O tipo unknown é quase igual ao any, porém ele é mais seguro por fazer você checar
// o tipo antes de executar alguma coisa. Usamos ele quando não sabemos com antecedência
// qual a tipagem do valor que iremos trabalhar.

let x: unknown;
 x = 10;
 x = 'daniel';      //perceba que ele não reclama em nenhum momento sobre a tipagem.
 x = 200;
 x = [];
 x = 20;

 const y = 10;

 if(typeof x === 'number') console.log(x+y);
 // Se eu tirar o 'if' acima (checagem), ele emite um aviso.

// AULA 16   Structural Typing (tipagem estrutural)
// Basicamente, isso é uma característica do TypeScript, a qual permite
// que a compatibilidade de tipos seja feita através da sua estrutura
// e não pelo nome explicitamente.

// No exemplo abaixo, temos uma breve simulação de um verificador de loggin.
// Nele, usamos o tipo 'User', que ao final, é cacpaz de ser reconhecido em
// diversas constantes só por conta da estrutura semelhante, não exigindo
// uma indeficação explícita do tipo.

type VerifyUserFn = (user: User, recievedValue: User) => boolean;
type User = { username: string; password: string };

// Função básica para comparar informações do usuário no 'b. dados' com o 'enviado'
const verifyUser: VerifyUserFn = (user, recievedValue) => {
  return (
    user.username === recievedValue.username &&
    user.password === recievedValue.password
  );
};

// Perceba que logo abaixo o ts não irá reclamar do tipo, pois ele já subentendeu pela estrutura
const BdUser = { username: 'Jõao', password: '123456' };
const recievedUser = { username: 'Jõao', password: '123456' };
const loggedIn = verifyUser(BdUser, recievedUser);

// Se os dados forem iguais, ele retornará true, se não, false.
console.log(loggedIn);

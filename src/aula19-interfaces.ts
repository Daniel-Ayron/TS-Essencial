// AULA 19   Interfaces
// Código personalizado, não é o da aula.

// Interfaces são muito semelhantes ao type alias. No código abaixo
// temos uma demonstração de sua aplicabilidade e diferenças.

//  1. TYPE ALIAS: ideal em definições de "opções" (Unions).
//  Aqui criamos um tipo que só aceita valores específicos.

type AccessLevel = 'admin' | 'editor' | 'viewer';
type Status = 'active' | 'inactive';


//   2. INTERFACE: ideal na definição de "objetos reais" e contratos.
//   É a melhor escolha para descrever a estrutura de uma entidade.

interface UserAccount {
  readonly id: number; // Garante que o ID nunca mude após criado
  name: string;
  email: string;
  role: AccessLevel; // Integrando o Type Alias aqui
}


//  3. EXTENSÃO (Herança): Interfaces são ótimas para evoluir objetos.
//  Aqui, 'StudentAccount' herda tudo de 'UserAccount' e adiciona novos campos.

interface StudentAccount extends UserAccount {
  enrollmentId: string;
  course: string;
}


//  4. INTERSECTION (&): o Type Alias resolve fusões rápidas, por exemplo
//  se precisarmos de um tipo temporário que combine dados de acesso com um horário.

type AccessLog = {
  timestamp: Date;
} & UserAccount;

// --- APLICAÇÃO PRÁTICA ---

const newUser: StudentAccount = {
  id: 1,
  name: 'Daniel Ayron',
  email: 'daniel@example.com',
  role: 'admin', // O TS sugere as opções do Type Alias
  enrollmentId: '2026-HTO',
  course: 'Web Dev'
};

const loginAttempt: AccessLog = {
  ...newUser,
  timestamp: new Date()
};

console.log(`Usuário ${newUser.name} (RA: ${newUser.enrollmentId}) logado com sucesso!`);
console.log(loginAttempt)

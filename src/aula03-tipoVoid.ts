// AULA 03  Tipo void (sem retorno)
// Usamos o tipo void quando uma função ou método não retorna nada.

function withoutReturn(...args: string[]): void {
  console.log(args.join(' ')); // só estou exibindo um log, sem retorno
}

withoutReturn('Daniel', 'Ayron');

const person = {
  name: 'Daniel',
  lastName: 'Oliveira',

  showName(): void {
    // Aqui também declaro o tipo void já que não possui retorno
    console.log(this.name + ' ' + this.lastName);
  },
};

person.showName();

// Apesar do typescript ja fazer inferencia de tipos em funções,
// o professor aconselhou a sempre declarar o tipo nas funções e métodos.

export { person };

// AULA 14   Tipo Intersection
// Intersection Type (&): É a fusão de dois ou mais tipos em um único tipo novo.
// Enquanto o Union (|) funciona como um "OU", o Intersection funciona como um "E".
// Ele é usado para criar objetos complexos que precisam herdar todas as regras de tipos menores.

// Types pequenos são muito comuns, pois podem ser reutilizados em diversos momentos
// 'entiquetando' algumas partes do código, como: isso 'temNome', aquilo 'temNumero' etc.
type HasAame = {name: string};
type HasALastName = {lastName: string};
type HasAnAge = {age: number};


// Types mais curtos geralmente são encontrados juntos a outros types:

type Pessoa = HasAame & HasALastName & HasAnAge; //Criando um 'objeto' de forma bruta

// Ao criar diversos tipos, podemos associá-los a um unico, que irá receber
// somente o tipo que é em comum entre todos, gerando a interseção.

type AB = 'A' | 'B';
type AC = 'A' | 'C';
type AD = 'A' | 'D';
type Intersection = AB & AC & AD; // Ao colocar o cursor sobre o tipo Intersection,
                                  // vemos que ele possui somente o A como tipo inferido.

const pessoa: Pessoa = {
    name: 'Daniels',
    lastName: 'Oliveira',
    age: 19
}

console.log(pessoa);


export {pessoa};


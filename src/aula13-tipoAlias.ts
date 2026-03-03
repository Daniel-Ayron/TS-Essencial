// AULA 13   Tipo Alias
// Type Alias: É a criação de um "apelido" para um tipo personalizado.
// Serve para evitar a repetição de tipos complexos e facilitar a leitura do código.
// Pense nele como uma "etiqueta" que você coloca em um conjunto de regras
// para reusá-las em qualquer lugar.

type Age = number;
type Person = {
  name: string;
  age: Age;
  salary: number;
  favoriteColor?: string;
};

type RGBcolor = 'Red' | 'Green' | 'Blue';   // -> Tudo o que for tipo, começa em maiúsculo.
type CMYKcolor = 'Cian' | 'Magent' | 'Yellow' | 'Black';
type FavoriteColor = RGBcolor | CMYKcolor;

const person: Person = {
  name: 'Daniel',
  age: 19,
  salary: 200_000,
};

export function setFavoriteColor(person: Person, color: FavoriteColor): Person {
  return { ...person, favoriteColor: color };
}

console.log(setFavoriteColor(person, 'Black')); // -> Veja que ao escolher a cor,
                                                  //  graças a tipagem ele já sugere as opções.
console.log(person);
// o Log acima é pra mostrar que eu nao alterei o objeto original.
// Isso acontece, pois fiz uma cópia do objeto original na minha função usando spread '...';
// Dar uma olhada na documentação sobre 'SHALLOW COPY' e 'DEEP COPY'.

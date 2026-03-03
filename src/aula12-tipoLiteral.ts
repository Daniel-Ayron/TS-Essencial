// AULA 12   Tipo literal
// O tipo Literal ocorre quando o valor é a própria restrição/tipo do meu elemento.
// Ele é usado principalmente com "Unions" (o símbolo |) para criar opções fixas.
// Ex: type Direcao = 'norte' | 'sul';
// Quando usamos constantes, já estamos usando o tipo literal, pois uma constante é imutavél.

let x = 10; // eslint-disable-line
// Um let com o tipo nunber pode receber qualquer outro valor desde que sejam números.

const a = 10; // eslint-disable-line
// Já uma const só aceita o valor 10 porque seu tipo (ou 'molde'), é 10.

const pessoa = {
  nome: 'Daniel' as const, // <- Posso usar esse termo para definir algo como literal/fixo.
  idade: 19,
};

// Ao juntar o tipo literal com o tipo union, temos uma réplica do tipo Enum
// com tipagem mais segura.

function escolhaCor(cor: 'Vermelho' | 'Amarelo' | 'Azul') {
  return cor;
}

console.log(escolhaCor('Vermelho'));

export default 1;

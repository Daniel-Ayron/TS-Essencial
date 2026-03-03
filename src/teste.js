var passengers = ['Jorge', 'Natalia', 'Dexter', 'Motorista'];

if (passengers.length === 5) {
  console.log('Carro está cheio!');
} else {
  passengers.push('Pedro');
}

for (let c = 0; c < 4; c++) {
  let delivered = passengers.shift();
  if (delivered === 'Motorista') {
    console.log('Motorista vazou!');
  }else{
  console.log(` Entregando o passageiro ${delivered}! `);
  }
}

if (passengers.length === 0) {
  console.log('O carro já está vazio!');
}

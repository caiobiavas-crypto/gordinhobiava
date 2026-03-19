//criar um programa para verificar se a temperatura quando menor que 15 e friu, quando 16 e 25 e agradavel, e quando maior que 25 e quente, usando OPERADOR TERMINAL
let temperatura = 20;
let resultado = temperatura < 15 ? 'frio' : temperatura <= 25 ? 'agradavel' : 'quente';
console.log('a temperatura está ' + resultado);
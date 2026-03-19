//Criar um programa para exibir: Se a nota for maior que 9 "Excelente". Se a nota estiver entre 8 e 7 "Ótimo". Se a nota estiver entre 6 e 5 "Bom". Se a nota tiver entre 4 e 2 "Regular". Se a nota for menor que 1 "Ruim"
let nota = 7;

if (nota > 9) {
    console.log('Excelente');
} else if (nota >= 8) {
    console.log('Ótimo');
} else if (nota >= 6) {
    console.log('Bom');
} else if (nota >= 4) {
    console.log('Regular');
} else {
    console.log('Ruim');
}
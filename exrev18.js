//Criar um programa para verificar se uma pessoa tem menos de 12 anos é "Criança", se tem entre 13 e 17 é "Adolescente", se tiver 18 ou mais é "Adulto".
let idade = 15;
if (idade < 12) {
    console.log("Criança");
} else if (idade >= 13 && idade <= 17) {
    console.log("Adolescente");
} else {
    console.log("Adulto");
}
function suma(a,b){
    return a + b;
}

function promedio(a, b) {
    return (a + b) / 2;
}

function librasAKilos(libras) {
    return libras * 0.453592;
}

function areaCirculo(radio) {
    return Math.PI * radio * radio;
}

// Datos quemados
const num1 = 5;
const num2 = 10;
const libras = 150;
const radio = 7;

// Cálculos
const resultadoPromedio = promedio(num1, num2);
const resultadoLibras = librasAKilos(libras);
const resultadoArea = areaCirculo(radio);

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('resultado').textContent = `El promedio de ${num1} y ${num2} es: ${resultadoPromedio}`;
    document.getElementById('resultadoLibras').textContent = `${libras} libras = ${resultadoLibras.toFixed(2)} kilos`;
    document.getElementById('resultadoArea').textContent = `Área del círculo con radio ${radio} = ${resultadoArea.toFixed(2)} unidades²`;
});
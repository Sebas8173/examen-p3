function toCelsius(f) {
    if (typeof f !== 'number' || !Number.isFinite(f)) {
        throw new TypeError('debe ser un numero finito');
    }

    return Number(((f - 32) * 5 / 9).toFixed(1));
}


function toFahrenheit(c) {
  if (typeof c !== 'number' || !Number.isFinite(c)) {
        throw new TypeError('debe ser un numero finito');
  }
  return Number(((c * 9 / 5) + 32).toFixed(1));
}

function movingAverages(series, window) {
    if (!Array.isArray(series) || series.some(v => typeof v !=='number' )) {
        throw new TypeError('debe ser solo numeros');
    }
    if (!Number.isInteger(window) ) {
        throw new RangeError('debe ser numero entero');
    }

    if(window < 2 || window > series.length){
        throw new RangeError('ventana fuera de rango');
    }

  const resultado = [];
  for (let i = 0; i <= series.length - window; i++) {
    const slice = series.slice(i, i + window);
    const avg = slice.reduce((acc, val) => acc + val, 0) / window;
    resultado.push(Number(avg.toFixed(2)));
  }
  return resultado;
}

module.exports = { toCelsius, toFahrenheit, movingAverages };
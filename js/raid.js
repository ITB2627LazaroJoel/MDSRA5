function simularRaid(nivel, discos, capacidad) {
  // La paridad se distribuye entre las unidades del conjunto.
  const paridad = { 0: 0, 5: 1, 6: 2 }[nivel];
  if (paridad === undefined || !Number.isInteger(discos) || discos < paridad + 2 ||
      discos > 24 || !Number.isFinite(capacidad) || capacidad < 0.01 || capacidad > 100) return null;

  const tb = valor => valor.toLocaleString('es-ES', { maximumFractionDigits: 2 }) + ' TB';
  const utiles = discos - paridad;
  return {
    raw: tb(discos * capacidad),
    usable: tb(utiles * capacidad),
    parity: tb(paridad * capacidad),
    failures: paridad === 1 ? '1 disco' : paridad + ' discos',
    share: (100 * utiles / discos).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' %',
    note: 'RAID ' + nivel + ' con ' + discos + ' discos iguales. Capacidad antes del formateo.'
  };
}

const form = document.querySelector('#raid');
const salida = document.querySelector('.output');
const unidades = document.querySelector('#disks');
const error = document.querySelector('#error');

function actualizar() {
  const nivel = document.querySelector('#level').value;
  const capacidad = document.querySelector('#size').valueAsNumber;
  const datos = simularRaid(nivel, unidades.valueAsNumber, capacidad);
  salida.hidden = !datos;
  unidades.setAttribute('aria-invalid', String(!datos));
  if (!datos) {
    const minimo = { 0: 2, 5: 3, 6: 4 }[nivel];
    error.textContent = 'RAID ' + nivel + ' requiere al menos ' + minimo + ' discos en este simulador.';
    unidades.focus();
    return;
  }
  error.textContent = '';
  const cantidad = unidades.valueAsNumber;
  const utiles = cantidad - { 0: 0, 5: 1, 6: 2 }[nivel];
  dibujarBarra(cantidad, utiles, 'Espacio útil equivalente a ' + utiles + ' de ' + cantidad + ' discos');
  for (const [id, valor] of Object.entries(datos)) {
    document.getElementById(id).textContent = valor;
  }
}

form.addEventListener('input', () => {
  salida.hidden = true;
  error.textContent = '';
  unidades.removeAttribute('aria-invalid');
});
form.addEventListener('submit', evento => {
  evento.preventDefault();
  actualizar();
});
actualizar();

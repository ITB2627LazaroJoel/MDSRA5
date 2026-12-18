// Convierte un entero de 32 bits sin signo en cuatro octetos decimales.
function aIPv4(numero) {
  return [24, 16, 8, 0].map(bits => (numero >>> bits) & 255).join('.');
}

function calcularSubred(ip, prefijo) {
  const octetos = ip.trim().split('.');
  const valido = octetos.every(parte => /^(0|[1-9]\d{0,2})$/.test(parte) && Number(parte) <= 255);
  if (!valido || octetos.length !== 4) return null;
  if (!Number.isInteger(prefijo) || prefijo < 0 || prefijo > 32) return null;

  // Cada octeto representa una cifra en base 256.
  const direccion = octetos.reduce((total, parte) => total * 256 + Number(parte), 0);
  const tamano = 2 ** (32 - prefijo);
  const red = Math.floor(direccion / tamano) * tamano;
  const final = red + tamano - 1;
  const reserva = prefijo < 31 ? 1 : 0;
  let nota = 'Se reservan la primera dirección para la red y la última para broadcast.';
  if (prefijo === 31) nota = 'En un enlace punto a punto /31 se utilizan las dos direcciones.';
  if (prefijo === 32) nota = 'Un prefijo /32 identifica una sola dirección.';

  return {
    network: aIPv4(red) + '/' + prefijo,
    mask: aIPv4(2 ** 32 - tamano),
    broadcast: reserva ? aIPv4(final) : 'No aplica',
    first: aIPv4(red + reserva),
    last: aIPv4(final - reserva),
    hosts: (tamano - 2 * reserva).toLocaleString('es-ES'),
    note: nota
  };
}

const form = document.querySelector('#ipv4');
const salida = document.querySelector('.output');
const entrada = document.querySelector('#ip');
const prefijo = document.querySelector('#prefix');
const error = document.querySelector('#error');

function actualizar() {
  const datos = calcularSubred(entrada.value, prefijo.valueAsNumber);
  salida.hidden = !datos;
  entrada.setAttribute('aria-invalid', String(!datos));
  if (!datos) {
    error.textContent = 'Escribe cuatro números del 0 al 255 separados por puntos, sin ceros iniciales.';
    entrada.focus();
    return;
  }
  error.textContent = '';
  const bits = prefijo.valueAsNumber;
  dibujarBarra(32, bits, bits + ' bits de red y ' + (32 - bits) + ' de host');
  for (const [id, valor] of Object.entries(datos)) {
    document.getElementById(id).textContent = valor;
  }
}

form.addEventListener('input', () => {
  salida.hidden = true;
  error.textContent = '';
  entrada.removeAttribute('aria-invalid');
});
form.addEventListener('submit', evento => {
  evento.preventDefault();
  actualizar();
});
actualizar();

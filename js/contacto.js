const form = document.querySelector('#contact');
const nombre = document.querySelector('#nombre');
const correo = document.querySelector('#correo');
const mensaje = document.querySelector('#mensaje');
const borrador = document.querySelector('#draft');
const texto = document.querySelector('#text');
const enviar = document.querySelector('#send');
const estado = document.querySelector('#status');

// Si JavaScript está activo, añadimos mensajes de error junto a cada campo.
form.noValidate = true;
function validar(campo) {
  const valor = campo.value.trim();
  let error = '';
  if (campo === nombre && (valor.length < 2 || !/\p{L}/u.test(valor))) {
    error = 'Indica tu nombre con al menos dos caracteres y alguna letra.';
  } else if (campo === correo && (!campo.validity.valid || /^\.|\.\.|\.@/.test(valor) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(valor))) {
    error = 'Usa una dirección válida, por ejemplo nombre@dominio.es.';
  } else if (campo === mensaje && valor.length < 10) {
    error = 'Escribe un mensaje de al menos 10 caracteres.';
  }
  campo.setAttribute('aria-invalid', String(Boolean(error)));
  document.getElementById('error-' + campo.id).textContent = error;
  return !error;
}

for (const campo of [nombre, correo, mensaje]) {
  campo.addEventListener('blur', () => validar(campo));
  campo.addEventListener('input', () => {
    borrador.hidden = true;
    if (campo.hasAttribute('aria-invalid')) validar(campo);
    document.querySelector('#counter').textContent = mensaje.value.length + ' / 600';
  });
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const errores = [nombre, correo, mensaje].filter(campo => !validar(campo));
  if (errores.length) {
    errores[0].focus();
    return;
  }

  const cuerpo = mensaje.value.trim() + '\n\n' + nombre.value.trim() + '\n' + correo.value.trim();
  texto.textContent = cuerpo;
  estado.textContent = '';
  if (form.dataset.email) {
    const asunto = 'Portfolio ASIX · ' + nombre.value.trim();
    enviar.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(asunto)
      + '&body=' + encodeURIComponent(cuerpo);
    enviar.hidden = false;
  }
  borrador.hidden = false;
  borrador.scrollIntoView({ block: 'nearest' });
  (enviar.hidden ? document.querySelector('#copy') : enviar).focus({ preventScroll: true });
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(texto.textContent);
    estado.textContent = 'Texto copiado.';
  } catch {
    const separador = document.createRange();
    separador.selectNodeContents(texto);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(separador);
    estado.textContent = 'Texto seleccionado. Usa la opción Copiar de tu dispositivo.';
  }
});

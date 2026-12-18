// El tema se mantiene al cambiar de página, si el navegador permite guardarlo.
const tema = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function aplicarTema(oscuro) {
  document.documentElement.classList.toggle('light', !oscuro);
  tema.setAttribute('aria-label', oscuro ? 'Activar modo claro' : 'Activar modo oscuro');
  tema.title = tema.getAttribute('aria-label');
}

try {
  aplicarTema(localStorage.getItem('tema-asix') !== 'claro');
} catch {
  aplicarTema(true);
}

tema.addEventListener('click', () => {
  const oscuro = document.documentElement.classList.contains('light');
  aplicarTema(oscuro);
  try {
    localStorage.setItem('tema-asix', oscuro ? 'oscuro' : 'claro');
  } catch {
    // Con el almacenamiento bloqueado el tema solo cambia en esta página.
  }
});

// La preferencia del sistema para reducir el movimiento se aplica también desde CSS.
const movimiento = document.querySelector('#motion');
function pausar(pausa) {
  document.documentElement.classList.toggle('paused', pausa);
  movimiento.title = pausa ? 'Activar animaciones' : 'Pausar animaciones';
  movimiento.setAttribute('aria-label', movimiento.title);
}
try {
  pausar(localStorage.getItem('pausa-asix') === 'si');
} catch {
  pausar(false);
}
movimiento.addEventListener('click', () => {
  const parar = !document.documentElement.classList.contains('paused');
  pausar(parar);
  try {
    localStorage.setItem('pausa-asix', parar ? 'si' : 'no');
  } catch {
    // Si no se puede guardar la preferencia, se mantiene hasta cambiar de página.
  }
});

// El reloj usa la hora local de la ciudad representada en la portada.
const reloj = document.querySelector('#clock');
if (reloj) {
  const hora = new Intl.DateTimeFormat('es-ES', {
    timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit'
  });
  const actualizarReloj = () => { reloj.textContent = hora.format(new Date()); };
  actualizarReloj();
  setInterval(actualizarReloj, 15000);
}

// Menú para pantallas pequeñas.
function mostrarMenu(abierto) {
  nav.classList.toggle('open', abierto);
  menu.setAttribute('aria-expanded', String(abierto));
  menu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}

menu.addEventListener('click', evento => {
  const abrir = !nav.classList.contains('open');
  mostrarMenu(abrir);
  if (abrir && evento.detail === 0) nav.querySelector('a').focus();
});
document.addEventListener('focusin', evento => {
  if (!nav.contains(evento.target) && evento.target !== menu) mostrarMenu(false);
});
window.matchMedia('(max-width: 760px)').addEventListener('change', () => mostrarMenu(false));
document.addEventListener('click', evento => {
  if (!menu.contains(evento.target)) mostrarMenu(false);
});
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && nav.classList.contains('open')) {
    mostrarMenu(false);
    menu.focus();
  }
});

// El ancla «Sobre mí» comparte página con Inicio.
function marcarPagina() {
  const inicio = nav.querySelector('[href="index.html"]');
  const sobreMi = nav.querySelector('[href="index.html#sobre-mi"]');
  if (!document.querySelector('#sobre-mi')) return;
  inicio.removeAttribute('aria-current');
  sobreMi.removeAttribute('aria-current');
  if (location.hash === '#sobre-mi') sobreMi.setAttribute('aria-current', 'location');
  else inicio.setAttribute('aria-current', 'page');
}
marcarPagina();
window.addEventListener('hashchange', marcarPagina);

// El catálogo muestra solo los artículos del área elegida.
const filtros = document.querySelectorAll('.filters button');
const proyectos = document.querySelectorAll('.list article');

filtros.forEach(boton => {
  boton.addEventListener('click', () => {
    const area = boton.textContent.trim();
    let cantidad = 0;
    filtros.forEach(filtro => filtro.setAttribute('aria-pressed', String(filtro === boton)));
    proyectos.forEach(proyecto => {
      proyecto.hidden = area !== 'Todos' && proyecto.dataset.area !== area;
      if (!proyecto.hidden) cantidad++;
    });
    document.querySelector('#count').textContent =
      cantidad === 1 ? '1 proyecto visible' : cantidad + ' proyectos visibles';
  });
});

// Una celda por bit de la dirección IPv4 o por disco del conjunto RAID.
function dibujarBarra(total, cantidad, descripcion) {
  const barra = document.querySelector('.meter');
  barra.replaceChildren();
  barra.title = descripcion;
  for (let i = 0; i < total; i++) {
    const celda = document.createElement('i');
    celda.style.setProperty('--i', i);
    if (i < cantidad) celda.classList.add('fill');
    barra.append(celda);
  }
  barra.nextElementSibling.textContent = descripcion;
}

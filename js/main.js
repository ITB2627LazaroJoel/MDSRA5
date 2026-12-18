// El tema se mantiene al cambiar de página, si el navegador permite guardarlo.
const tema = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');

function aplicarTema(oscuro) {
  document.documentElement.classList.toggle('dark', oscuro);
  tema.setAttribute('aria-label', oscuro ? 'Activar modo claro' : 'Activar modo oscuro');
}

try {
  aplicarTema(localStorage.getItem('tema-asix') === 'oscuro');
} catch {
  aplicarTema(false);
}

tema.addEventListener('click', () => {
  const oscuro = !document.documentElement.classList.contains('dark');
  aplicarTema(oscuro);
  try {
    localStorage.setItem('tema-asix', oscuro ? 'oscuro' : 'claro');
  } catch {
    // Con el almacenamiento bloqueado el tema solo cambia en esta página.
  }
});

// Menú para pantallas pequeñas.
function mostrarMenu(abierto) {
  nav.classList.toggle('open', abierto);
  menu.setAttribute('aria-expanded', String(abierto));
  menu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}

menu.addEventListener('click', () => mostrarMenu(!nav.classList.contains('open')));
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

# Portfolio de Joel Lázaro Gómez

TA05 de Lenguajes de Marcas, ASIX C, curso 2026/27. Institut Tecnològic de Barcelona. Equipo 04, Joel Lázaro Gómez y Sam Laarej.

[Visitar la web](https://joel-lazaro-asix.bushylilac32.chatgpt.site) · [Repositorio en GitHub](https://github.com/ITB2627LazaroJoel/MDSRA5)

La portada reúne dos herramientas de ASIX. Una calcula el rango de una subred IPv4. La otra permite comparar el espacio útil y la tolerancia a fallos en distintos niveles RAID. El catálogo incluye también el propio portfolio como proyecto de desarrollo web.

## Cómo abrirlo

Descomprime el ZIP y abre `index.html` en un navegador moderno. Puedes usar Live Server en VS Code para trabajar con un servidor local. Los recursos visuales y las tipografías están incluidos. Los cálculos funcionan sin conexión.

## Organización del proyecto

| Archivo o carpeta | Función |
| --- | --- |
| `index.html` | Presentación, proyectos destacados, biografía y formación. |
| `proyectos.html` | Catálogo con filtros por área. |
| `ipv4.html` y `js/ipv4.js` | Cálculo de la red, máscara, broadcast y direcciones utilizables. |
| `raid.html` y `js/raid.js` | Capacidad y fallos tolerados en RAID 0, 5 y 6. |
| `contacto.html` y `js/contacto.js` | Validación de nombre, correo y mensaje. Vista previa y copia del borrador. |
| `css/style.css` | Estilos comunes, variables de color, Grid, Flexbox y reglas para móviles. |
| `js/main.js` | Tema claro y oscuro, menú móvil, navegación y filtrado por área. |
| `img/` y `fonts/` | Logo, iconos, ilustraciones WebP, tipografías y sus licencias. |
| `docs/` | [Boceto inicial](docs/Boceto-TA05.pdf) y [árbol HTML de la portada](docs/Arbol-HTML-TA05.pdf). |

## Decisiones de diseño

Todas las páginas comparten `header`, `nav`, `main` y `footer`. En la portada cada proyecto es un `article` y la formación se agrupa en un `aside`. Con una anchura máxima de 760 px, los proyectos se apilan y aparece un menú plegable. La navegación admite teclado y hay un enlace para saltar al contenido.

El cambio de tema guarda la elección en `localStorage` cuando el navegador lo permite. Los botones del catálogo comparan el filtro con el atributo `data-area` de cada artículo. Cada herramienta valida sus entradas y oculta los resultados anteriores al cambiar los datos.

El formulario comprueba los datos antes de crear un borrador mediante `mailto:`. El visitante lo revisa y decide si lo envía en su cliente de correo. Si no tiene uno configurado, puede copiar el texto y utilizar su correo web. El sitio no almacena los mensajes.

## Casos de prueba

| Prueba | Resultado esperado |
| --- | --- |
| En el catálogo, pulsar Redes y luego Todos | Aparece solo IPv4 y después vuelven los tres proyectos. |
| Introducir 192.168.1.70 con /26 | Red 192.168.1.64, broadcast 192.168.1.127 y 62 hosts. |
| Cambiar el prefijo a /24 | 254 hosts utilizables. |
| Introducir 300.0.0.1 | Aviso por octeto fuera de rango. |
| Usar cuatro discos de 2 TB con RAID 5 y luego RAID 6 | 6 TB y 4 TB útiles, respectivamente. |
| Elegir tres discos con RAID 6 | Aviso de que se requieren al menos cuatro discos. |
| Pulsar Preparar mensaje sin datos | Un aviso por campo y foco en el primer error. |

El cálculo IPv4 cuenta direcciones según el prefijo, sin descontar bloques de uso especial. Un /31 se trata como enlace punto a punto y un /32 como dirección única. El simulador RAID trabaja con discos iguales, de 2 a 24 unidades, y muestra valores teóricos antes de formatear.

## Referencias y recursos

- [RFC 1878, tablas de subredes IPv4](https://www.rfc-editor.org/rfc/rfc1878).
- [RFC 3021, enlaces punto a punto con /31](https://www.rfc-editor.org/rfc/rfc3021).
- [IBM, comparación de niveles RAID](https://www.ibm.com/docs/en/power6?topic=arrays-raid-level-summary).
- DM Sans y Space Grotesk, bajo licencia SIL Open Font License. Las licencias se incluyen en `fonts/`.
- Ilustraciones del ordenador, el switch y los discos generadas para este proyecto con IA. Se ha utilizado asistencia de IA para desarrollar el código, documentarlo y probarlo.


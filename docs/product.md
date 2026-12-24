# Producto

## Para quién

Estudiantes de Ingeniería Informática del ITBA que quieren leer un apunte ya, desde el celular o la computadora. No hay cuentas ni inicio de sesión.

## Pantallas

Cada una tiene su diseño y su ficha en `prototype/components/`.

| Pantalla | Qué hace | Diseño |
| --- | --- | --- |
| Inicio | Buscador y todas las materias por año, con su código | `ScreenHome` |
| Materia | Datos de la cursada, unidades, links a Drive y trabajos prácticos | `ScreenSubject` |
| Apunte | La nota, las unidades de la materia y el índice de títulos, que se oculta | `ScreenNote` |
| Buscador | Se abre con ⌘K, Ctrl K o `/` desde cualquier página. Busca en nombres y en todo el texto | `ScreenSearch` |
| Grafo | Todas las materias y los links entre notas | `ScreenGraph` |
| Celular | Las cinco anteriores | `ScreenMobile` |

## Además

- **PDF por unidad**, con el estilo de los apuntes.
- **Vista previa** al pasar el mouse por un link a otra nota.
- **Tema** claro u oscuro según el sistema, con un botón para cambiarlo.
- **Reportar un error:** abre un issue en `itba-notes` con la nota y la sección ya cargadas.

## Qué queda afuera

- Lista de menciones o minigrafo dentro del apunte. Se probaron y se descartaron.
- PDF de la materia completa.
- Favoritos, progreso de lectura o cualquier dato por usuario.
- Editar notas desde la web.
- La materia `72.45 - Proyecto Final`: no es pública.

## Más adelante

Un servidor MCP que devuelva información de los apuntes. No se construye ahora, pero va a leer los mismos datos que genera la etapa 2, así que ese formato tiene que servir sin la web.

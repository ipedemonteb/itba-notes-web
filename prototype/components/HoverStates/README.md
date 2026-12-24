Qué cambia al pasar el mouse y al elegir.

**Lo que no se puede tocar no reacciona.** Si algo cambia al pasar el mouse, hace algo al hacer clic. En una fila que reacciona, toda la fila es clickeable.

La regla de color: **sobre un color, el mismo color un paso más fuerte; el violeta, solo en links.**

Es lo que hace un bloque de código con la línea activa: no cambia el color del texto, se marca la línea y su número.

- **Sobre el tono de un año** (unidades, materias, resultados): el fondo sube un paso y la franja pasa a `year-*-strip`. El texto sigue en `foreground`. Nunca violeta.
- **Elegido:** la franja va en `year-*` pleno y el texto en 600.
- **Controles sin color** (botones sin fondo, menús): fondo `accent`, que ahora es el gris azulado del código.
- **Títulos del índice de la nota:** están sobre blanco, así que al pasar el mouse van en violeta. El que se está leyendo, en gris azulado.
- **Links** a otras notas o a otros sitios: siempre en violeta; al pasar el mouse se subrayan.
- El medio paso entre `-tint` y `-gutter` se calcula: `color-mix(in srgb, var(--yg) 50%, var(--yt))`.
- El foco de teclado es siempre el anillo violeta `ring`, en todos los fondos.

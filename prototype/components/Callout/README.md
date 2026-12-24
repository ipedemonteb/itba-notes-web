Las cajas de colores de los apuntes, con el tono, el fondo y las sangrías del PDF.

**Se usa** solo dentro de `.note`. Nunca para avisos de la interfaz.

**Recibe** `type` (el de Obsidian, en minúscula), `title` y el cuerpo ya renderizado. Si el tipo trae `+` o `-`, es un `<details>` (abierto o cerrado) y suma la flecha.

- En los apuntes hay 205 info, 197 tip y 69 warning; el resto son menos de 20 en total.
- Fondo: `callout-<tipo>-bg`. Título e ícono: `callout-<tipo>`. Cuerpo: `note-text`.
- **El cuerpo empieza en la misma línea que el título:** 26px desde el ícono (18 del ícono y 8 de separación), en computadora y en celular. A la derecha quedan 44px, lo mismo que a la izquierda; en celular, 16px. Es la única diferencia con el PDF, que corre el cuerpo más adentro.
- Tipos que comparten color: important y abstract con tip, question con warning, note y todo con info, failure y bug con danger.
- shadcn: no uses `Alert`, que trae borde y otra estructura. Para las plegables, `Collapsible` sobre esta misma marca.

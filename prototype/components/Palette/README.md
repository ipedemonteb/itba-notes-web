La paleta completa: ocho tonos con la misma intensidad y un solo gris.

El punto de partida son las cajas info, tip y warning del PDF, que no cambian. Las tres tienen casi la misma intensidad: 0,13 de croma en OKLCH. Los otros cinco tonos se llevaron a ese valor.

- **Pasos de cada tono:** pleno, 55 % (`-strip`), 30 % (`-gutter`) y 10 % (`-tint`), siempre mezclado con `background`. En oscuro: pleno, 80 %, 32 % y 13 %.
- **Cuánto lugar ocupa cada paso:** cuanto más grande la superficie, más suave. El 10 % va en bandas e índices, el 55 % en las franjas del año, y el pleno solo en marcas chicas.
- **Violeta y rojo** tienen además una versión oscura (`primary` y `destructive`) con el mismo tono, para texto y botones.
- **Grises:** todos salen del gris azulado del código (tono 264). No uses grises neutros en la interfaz.
- **Años:** van en el orden del espectro, así las bandas del inicio pasan de una a otra sin saltos.
- **Para sumar un color:** `oklch(0.76 0.128 <tono>)` en claro y `oklch(0.69 0.115 <tono>)` en oscuro. Antes, fijate si alguno de los ocho sirve.

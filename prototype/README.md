ITBA Notes publica los apuntes de Obsidian de Ignacio para que cualquiera los lea, busque y baje en PDF. El diseño tiene dos partes con reglas distintas: **el contenido del apunte se respeta tal cual** y **la interfaz es nueva**.

## Las dos partes

| | Contenido del apunte | Interfaz |
| --- | --- | --- |
| Qué es | Todo lo que está dentro de `.note` | Barra, índices, buscador, portadas |
| De dónde sale | Del PDF exportado y del vault | De los colores de las cajas, con layouts propios |
| Tokens | `note-*`, `callout-*`, `code-*`, `syn-*`, `table-*`, `diagram-*` | Los de shadcn y `year-*` |
| Se puede cambiar | No | Sí |

No uses un token de una parte en la otra.

## La idea

La interfaz sale de un solo elemento de los apuntes: **la franja de los números de línea** de los bloques de código. Todo lo que tiene un orden se muestra igual: una franja con el número y, al lado, el mismo tono más claro.

- La portada de una materia es una franja con el año arriba y las unidades numeradas debajo.
- En el inicio se reduce a un cuadradito con el número del año.
- Los resultados del buscador llevan el número de unidad en su franja.
- El grafo identifica cada nota por el número de su unidad y el color de su año.

No la uses como adorno: si la lista no tiene un orden real, no lleva franja.

## Color

Todo sale de las cajas de los apuntes. Info, tip y warning tienen la misma intensidad, y los demás tonos se igualaron a ella. Son ocho tonos y un gris; la muestra está en `Palette`.

- **Cuanto más grande la superficie, más suave el color.** Bandas e índices al 10 % (`-tint`), columnas de números al 30 % (`-gutter`), franja y cuadradito del año al 55 % (`-strip`). El tono pleno va solo en marcas chicas: unidad abierta y puntos del grafo.
- **Años**, en el orden del espectro: azul, cian, verde, amarillo, naranja y, para las electivas, rosa.
- **Violeta (`primary`)**: links, el foco de teclado y, como mucho, un botón por pantalla. Es el color de los links en los apuntes. No va como texto sobre el fondo de un año ni se usa para ningún año.
- **Rojo (`destructive`)**: solo errores.
- **Gris azulado**: el de los bloques de código, de `background` a `foreground`. La interfaz no usa grises neutros ni negro puro.
- **Fondo**: `background` es blanco, como el PDF. En oscuro es el mismo gris azulado, casi negro.
- Ningún color de año ni de caja es color de texto en la interfaz. Sobre `year-*` y `year-*-strip` el texto va en `year-foreground`.

En un apunte, el azul es una caja `info`. En la navegación, es primer año. No conviven en la misma zona.

El contenido conserva lo suyo: texto negro, tablas en gris neutro, código con fondo Nord y colores Tokyo Night, y diagramas en terracota.

## Al pasar el mouse

**Lo que no se puede tocar no reacciona al mouse.** Dibujos, cajas, tablas y fórmulas quedan quietos.

En lo que sí se toca, funciona como la línea activa de un bloque de código: se marca la línea y su número, y el texto no cambia de color. La muestra está en `HoverStates`.

- **Sobre el tono de un año:** el mismo tono, un paso más fuerte. Nunca violeta.
- **Controles sin color:** gris azulado (`accent`).
- **Links y títulos sobre blanco:** violeta.

## Conexiones entre notas

Se ven solo en la página del grafo, con todas las materias y cómo se tocan. El apunte no lleva grafo ni lista de menciones; los links dentro del texto muestran una vista previa.

## Tipografía

- `display`, **Familjen Grotesk**: nombres de materias, años, unidades y títulos de la interfaz. Nunca dentro de un apunte.
- `sans`: el apunte y el texto de la interfaz. En dispositivos de Apple es SF Pro, la letra de los apuntes. En el resto es **Inter**, porque la licencia de SF Pro no permite publicarla en una web.
- `mono`: Menlo donde está instalada y **DejaVu Sans Mono** en el resto, que tiene prácticamente el mismo dibujo. Va en código, códigos de materia y números de unidad.

El mínimo es 13px. Los títulos van en minúscula salvo la primera palabra y los nombres de materias y unidades, que se escriben como en el vault.

## Espacio, bordes y movimiento

- Base de 4px. El apunte mide hasta `note-width` y su espaciado escala con el tamaño del texto.
- El inicio pone el buscador en el centro de un grafo, con un círculo por año y un fragmento en cada uno. Debajo, la lista de materias es angosta (912px) y casi sin color. La banda grande de color queda solo para la portada de cada materia.
- Lo que acompaña al apunte es chico y se puede sacar del medio: descargar y ocultar el índice son dos íconos en la esquina superior derecha.
- No hay tarjetas con borde ni tarjetas dentro de tarjetas.
- `shadow-float` solo en lo que flota: buscador, vista previa y panel de unidades en celular.
- Foco: anillo `ring` sólido de 2px, separado 2px.
- Movimiento: aparición de paneles en 150 ms y, en el inicio, los anillos que giran muy lento y un pulso cada tanto hacia el buscador. Con movimiento reducido, sin animación.

## Texto

Español rioplatense, con voseo. Frases cortas que dicen qué pasa.

- "Descargar PDF", "Reportar un error", "Buscar en los apuntes".
- Vacío: "Esta unidad todavía no está escrita."
- Sin resultados: "No hay nada sobre «mutex». Probá con otra palabra o mirá las materias."
- Sin emojis en la interfaz. Los de las notas índice no se publican.
- El pie aclara siempre: "No es un sitio oficial del ITBA."

## Íconos

Lucide, el de shadcn: trazo de 2px, 16px en la interfaz y 18px en las cajas. Los de Cupertino son SF Symbols y Apple no permite usarlos en la web, así que en las cajas van `info`, `lightbulb` y `circle-alert`, los más parecidos.

Los logos de otros servicios van solo en links que llevan a ellos, con sus colores originales: `google-drive.svg` y `github.svg` (en oscuro, `github-dark.svg`), en `assets/Logos`.

ITBA Notes no tiene logo. El nombre va en `display` 700 con un bloque de dos tonos al lado. No uses el logo del ITBA.

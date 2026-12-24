Unidades de una materia, con los números en la franja, como las líneas de un bloque de código.

**Dos formas.** Angosta: índice lateral de la vista de lectura. Completa (`.full`): portada de la materia, con temas, tiempo de lectura y descarga.

**Recibe** número, nombre y URL; la completa suma los títulos `##` de la nota y los minutos (palabras ÷ 200). Va dentro de un elemento con `data-year`.

- El número sale del nombre del archivo ("02. Datos") y se muestra una sola vez, en la franja.
- La unidad abierta usa `aria-current="page"`: fondo `background`, que la une con la hoja, y franja en `year-*` pleno.
- Redes tiene dos listas, Teoría y Práctica: dos `UnitList` con su título.
- shadcn: en escritorio, `ScrollArea`; en celular, dentro de `Sheet` desde abajo.

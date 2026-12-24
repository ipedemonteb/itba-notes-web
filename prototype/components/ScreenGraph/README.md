Grafo de todas las notas. Cada materia es un círculo con sus unidades alrededor, en orden; las líneas son los links entre notas. Se puede probar: pasá el mouse, tocá una nota, filtrá por año.

No copia el grafo de Obsidian, donde cada nota flota suelta. Acá 188 de las 236 notas todavía no tienen links y serían puntos perdidos: agruparlas por materia deja ver qué materias se tocan.

- **Datos:** se calculan al compilar. Nodo: ruta, número, nombre, materia y año. Conexión: origen, destino y cantidad de links. No cuentan los links de las notas índice.
- **Posiciones:** también al compilar, con `d3-force` sobre las materias y semilla fija, para que el grafo no cambie de forma en cada visita. Cada anillo se rota para que sus líneas sean lo más cortas posible.
- **Nota conectada:** `year-*` pleno, de 6px o más según cuántas la enlazan. **Sin conexiones:** `year-*-gutter`, 4,5px.
- **Líneas:** `input`; las de la nota elegida, `primary`.
- Al pasar el mouse se resaltan la nota y sus vecinas, con sus nombres. Al tocarla queda fija y se abre la ficha. Esc la cierra.
- Se puede acercar y mover con `d3-zoom` (no está en esta muestra). El área que responde al toque es de 24px como mínimo aunque el punto sea más chico.
- `/grafo?nota=…` abre con esa nota elegida: sirve para compartir una vista.
- shadcn: `Switch` para "Solo notas conectadas", `ToggleGroup` múltiple para los años y `Card` para la ficha.
- En celular: el grafo ocupa toda la pantalla, los filtros van en un `Sheet` y la ficha sale desde abajo.
- Con teclado: Tab entra al grafo, las flechas pasan de una nota conectada a otra y Enter abre la ficha (falta en esta muestra).

Buscador de todo el sitio: primero unidades por nombre, después coincidencias en el texto.

**shadcn:** `CommandDialog` con `shouldFilter={false}`; los resultados los da el índice (Pagefind o similar), generado al compilar.

**Recibe** por resultado: año, número de unidad, sección, materia y fragmento con la coincidencia.

- La materia va siempre: hay diez unidades que se llaman "Introducción".
- La franja lleva el tono del año. La elegida toma el tono del año: fondo `-tint` y franja plena. La coincidencia va en negrita sobre `-gutter`, como un resaltador.
- Se abre con ⌘K o Ctrl K y con `/`. Lleva a la sección exacta, no al principio de la nota.
- Sin resultados: "No hay nada sobre «…». Probá con otra palabra o mirá las materias.", con link al inicio.
- Ignora tildes y mayúsculas.

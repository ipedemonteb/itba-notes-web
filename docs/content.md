# Contenido

Relevado sobre la copia local de `itba-notes` el 24 de diciembre de 2026. Los números sirven para dimensionar y comprobar, no van fijos en el código.

## Estructura

```
01. Primer Año/
  72.31 - Programación Imperativa/
    PI.md                  nota índice: datos, links y trabajos prácticos
    Teoría/
      01. Programas.md
      Resources/           imágenes y dibujos de Excalidraw
06. Electivas/
```

- 23 materias y 236 notas: 230 unidades y 6 notas sueltas (cuatro `Resumen`, `Cheatsheet` y `Clase De Consultas`). Aparte, 23 notas índice. En GitHub hay 223: las 13 de Ingeniería de Software I todavía no están pusheadas.
- Redes tiene además una carpeta `Práctica`, que va como segunda lista de unidades.
- La nota índice es la que tiene `Código` en el frontmatter. Las 23 tienen los mismos campos: Código, Nombre, Cursada, Créditos y Docentes.
- El nombre corto de la materia (PI, SO, Redes) es el nombre del archivo índice. El largo sale del campo `Nombre`, no de la carpeta: en Ingeniería de Software II no coinciden.
- **La lista de unidades sale de los archivos de la carpeta**, no de los links del índice: a dos materias les falta uno.
- Las tablas "Links Útiles" y "Trabajos Prácticos" del índice alimentan la portada de la materia. Todos los links van a `drive.google.com`, `docs.google.com` o `github.com`.

## Qué no se publica

Solo se leen las carpetas que empiezan con `01.` a `06.`. Dentro de ellas, se saltean:

- `72.45 - Proyecto Final`. Está en el `.gitignore` de `itba-notes`, pero sí aparece en la copia local.
- `Resources`, como navegación. Sus imágenes se usan solo si una nota las llama.
- `Repaso*.md` y `*.excalidraw.md`.
- Los PDF y `.docx` sueltos.

## Nombres repetidos

Diez materias tienen "01. Introducción" y cuatro, "Resumen". Por eso:

- La identidad de una nota es su ruta, nunca su título.
- Los resultados de búsqueda muestran siempre la materia.
- Un link `[[Nombre]]` se resuelve en este orden: ruta completa, misma carpeta, misma materia, resto del vault.
- En el índice de Redes, los links debajo de "Prácticas" apuntan a la carpeta `Práctica`. "07. Kubernetes" y "10. Kubernetes" son notas distintas.

## Sintaxis que hay que soportar

| Bloque | Cantidad | Notas |
| --- | --- | --- |
| Imágenes `![[archivo\|center\|588]]` | 1.950 | Alineación y ancho en px son opcionales. A veces viene `588x300` |
| Código | 1.050 | Sobre todo C, Java, SQL y Bash. El lenguaje viene en cualquier capitalización |
| Cajas (callouts) | 490 | Casi todas info, tip y warning. Con o sin espacio después de `>` |
| Fórmulas | 140 notas | En línea y en bloque |
| TikZ | 89 | |
| Mermaid | 47 | Uno está adentro de una caja |
| Links entre notas | 49 | Sin contar los de las notas índice. Con alias, sección y ruta |
| Excalidraw | 5 | Todos en Arquitectura de Computadoras. El `.excalidraw.md` guarda el dibujo comprimido |

## Rarezas

Cada una rompió algo al probar. Hay un ejemplo de todas en `fixtures/blocks.md`.

1. **Un salto de línea simple es un salto de línea.** Markdown estándar los une; Obsidian no.
2. **`---` pegado a un párrafo es un separador**, no un título. Pasa unas 25 veces.
3. **Texto o imagen pegados debajo de una tabla.** La tabla termina ahí. Pasa unas 35 veces.
4. **`|` dentro de `[[...]]` en una fila de tabla** no separa celdas.
5. **`$` sueltos en el texto.** Una fórmula no empieza ni termina con un espacio, y el `$` de cierre no va seguido de un dígito.
6. **`\$` dentro de una fórmula**, como signo de pesos.
7. **Texto con forma de etiqueta HTML**, como `<user>`. Se muestra como texto. Solo se aceptan etiquetas de formato: `br`, `sub`, `sup`, `kbd`, `code`, `span`, `u`.
8. **`\begin {document}` con un espacio** en un TikZ.
9. **Una caja plegable** (`[!info]-`) con una tabla adentro.
10. **Notas vacías.** Se muestran con un aviso, sin botón de PDF.
11. **Emojis en los títulos** de las notas índice. No se publican.

## Errores en las notas

Para corregir en Obsidian, no desde acá:

- [ ] `BDII.md`: falta "10. Neo4j" en el índice.
- [ ] `SOA.md`: falta "14. Emergencias y Manejo Ambiental" en el índice.
- [ ] Criptografía, `01. Introducción.md`, línea 24: `($cantidad de letras - 1)` tiene un `$` de más y rompe la fórmula.
- [ ] Arquitectura, `03. Assembler y C.md`: está vacía.
- [ ] Ingeniería de Software I, `07. Estimación y Planificación de Proyectos.md`: tiene una caja que avisa que está incompleta.

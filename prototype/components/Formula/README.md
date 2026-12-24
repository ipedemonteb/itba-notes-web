Fórmulas de LaTeX con la tipografía de MathJax, la misma que usa Obsidian.

**Se usa** para `$…$` (en línea) y `$$…$$` (en bloque, centrada).

**Recibe** el LaTeX. Se genera SVG al compilar con `mathjax-full`, así no carga nada en el navegador; el color es `currentColor`, que funciona en los dos temas.

- Una fórmula ancha se desplaza dentro de `.formula`.
- KaTeX no: la letra cambia y no soporta todo lo que hay en los apuntes.

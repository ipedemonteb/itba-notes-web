Bloque de código con la franja de números de línea, fondo Nord y colores Tokyo Night.

**Se usa** para todo bloque ``` de un apunte. La franja numerada es además la firma visual de la interfaz.

**Recibe** el código y el lenguaje. En el vault el lenguaje viene en cualquier capitalización (`java`, `Java`): normalizalo a minúscula.

- Resaltado con Shiki o Prism al compilar, nunca en el navegador. Las clases `tk-k tk-s tk-ch tk-n tk-f tk-t tk-o tk-m tk-c` van a `syn-keyword … syn-comment`.
- La franja queda fija al desplazar en horizontal. El código no corta renglones.
- El botón de copiar aparece al pasar el mouse o enfocar, y queda siempre visible en pantallas táctiles. Copia sin los números.
- Código en línea: `code-inline-text` sobre `code-bg`, radio `radius-sm`.

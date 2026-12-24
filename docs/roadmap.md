# Etapas

Una por vez, cada una en su rama y su PR. Se publica desde la primera, así cada avance se ve en una dirección real.

**Estado: etapa 1, en curso.** Están la base, la lectura de materias y unidades, y los workflows. Falta conectar Cloudflare e `itba-notes`.

**Orden acordado el 24 de diciembre de 2026:** primero la actualización automática (adelantada de la etapa 7), después el inicio y la materia, y después el apunte. Las pruebas de TikZ, Mermaid y fórmulas entran con el apunte; la de PDF, con la etapa 5.

## 1. Base y pruebas de riesgo

- Proyecto con Astro, React, Tailwind 4 y shadcn. Variables de `prototype/tokens.json`, fuentes y cambio de tema.
- Despliegue a Cloudflare desde GitHub Actions, con una página de prueba.
- Una prueba chica de cada cosa que puede salir mal, dentro de GitHub Actions: un TikZ, un Mermaid, una fórmula y un PDF de una página.

**Termina cuando:** la página de prueba está publicada en claro y oscuro, las cuatro pruebas salen bien en GitHub Actions y se sabe cuánto tarda cada una.

## 2. Lectura de las notas

- Del vault a los datos intermedios de `docs/architecture.md`.
- Render de una nota a HTML con todas las rarezas de `docs/content.md`.
- Pruebas automáticas sobre `fixtures/blocks.md`.

**Termina cuando:** se renderizan las 236 notas, los totales coinciden con `docs/content.md` o se explica la diferencia, hay 40 conexiones entre notas, y "02. Datos" se ve igual que `prototype/components/Note`.

## 3. Inicio, materia y apunte

- Las tres pantallas con todo el contenido, en computadora y celular.
- Índice de la nota que se oculta y recuerda la elección.
- Reportar un error.

**Termina cuando:** se puede llegar a cualquier apunte desde el inicio, con mouse, dedo o teclado, y cada pantalla coincide con su diseño. **Acá el sitio ya sirve y se puede compartir.**

## 4. Buscador y vista previa

- Buscador por nombre y por texto, que lleva a la sección exacta.
- Vista previa de links.

**Termina cuando:** "punteros a funcion", sin tilde, encuentra la unidad 14 de Programación Imperativa y la sección Señales de Sistemas Operativos.

## 5. PDF

- Un PDF por nota y el botón en el apunte, en la portada de la materia y en celular.
- Encabezado y pie como en `docs/architecture.md`, sin el logo del ITBA.
- Se rehacen solo los PDF de las notas que cambiaron.

**Termina cuando:** están los PDF de todas las notas con contenido, y el de "02. Datos" tiene la misma cantidad de páginas que el exportado de Obsidian (8) o se explica la diferencia.

## 6. Grafo

- La página del grafo, con filtros, ficha, zoom y versión para celular.

**Termina cuando:** coincide con `ScreenGraph`, se puede recorrer con teclado y no traba un celular común.

## 7. Actualización automática y cierre

- Caché de lo que no cambió. El aviso desde `itba-notes` ya se hizo en la etapa 1.
- Página de error, imagen para compartir links, mapa del sitio y redirecciones.
- Revisión de accesibilidad y velocidad.

**Termina cuando:** un cambio en una nota aparece en el sitio sin tocar nada a mano.

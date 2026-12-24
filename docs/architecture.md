# Arquitectura

## Decisiones

| Tema | Decisión | Por qué |
| --- | --- | --- |
| Repos | Contenido en `itba-notes`, código acá | El vault queda limpio y se puede tocar la web sin riesgo para las notas |
| Framework | Astro, sitio estático | El contenido solo cambia con un push. No hace falta servidor ni base de datos |
| Interfaz | shadcn sobre React y Tailwind 4 | React va solo donde hay interacción: buscador, paneles, vista previa y grafo. El apunte es HTML puro |
| Contenido | En GitHub Actions se clona al compilar, en `.content/` | Un submódulo obligaría a hacer un commit acá por cada cambio en las notas |
| Compilación | GitHub Actions | Necesita LaTeX y Chrome |
| Hosting | Cloudflare Workers, archivos estáticos, publicados con `cf` | El plan gratis permite 20.000 archivos de hasta 25 MB. Sobra. `cf` publica una carpeta ya compilada sin configuración aparte |
| Buscador | Índice estático, con Pagefind como primera opción | No necesita servidor. Hay que comprobar que ignore tildes; si no, proponé otra |
| PDF | Chrome automatizado en GitHub Actions, a partir del mismo HTML del apunte | Exportar a mano desde Obsidian se desactualiza. Desde el navegador de cada uno, Safari y Firefox no permiten encabezado ni número de página propios |

## Trabajar en la computadora

La variable `NOTES_DIR` apunta a la copia local de `itba-notes`. Si no está, se usa `.content/`. La copia local tiene archivos que no son públicos, así que las exclusiones de `docs/content.md` se aplican siempre.

## De un push al sitio

`itba-notes` en GitHub es la fuente de verdad: el sitio muestra solo lo que está pusheado.

1. Push a `main` en `itba-notes`.
2. Un workflow de ese repo inicia `deploy.yml` en este.
3. Este repo baja las notas, solo el último commit (`pnpm fetch-notes`).
4. Genera datos, imágenes, gráficos y PDF. Lo que no cambió sale de la caché.
5. Astro arma todas las páginas y el índice de búsqueda. No se rehacen páginas sueltas: un cambio en una nota también toca la portada, los links, el buscador y el grafo.
6. `cf deploy` publica en Cloudflare. Si algo falla, queda la versión anterior.

`deploy.yml` corre también con cada push a `main` de este repo y una vez por día, por si falla el aviso. GitHub apaga ese chequeo diario tras 60 días sin actividad en este repo; se vuelve a activar desde la pestaña Actions. En los PR compila y prueba, pero no publica.

### Configuración, una sola vez

La hace Ignacio. Ningún valor va en el repo.

| Secreto | Repo | Qué es |
| --- | --- | --- |
| `CLOUDFLARE_API_TOKEN` | `itba-notes-web` | Token de Cloudflare con la plantilla "Edit Cloudflare Workers", limitado a la cuenta |
| `CLOUDFLARE_ACCOUNT_ID` | `itba-notes-web` | ID de la cuenta |
| `WEB_DEPLOY_TOKEN` | `itba-notes` | Token de GitHub "fine-grained", solo para `itba-notes-web` y solo con permiso "Actions: Read and write". No puede modificar código. Cuando vence, hay que renovarlo |

El workflow de `itba-notes` es `docs/itba-notes/update-web.yml`. Se copia a `.github/workflows/` de ese repo. Es lo único que se toca del otro lado, y lo hace Ignacio.

## Datos intermedios

La lectura del vault produce JSON antes de armar cualquier página. Lo usan la web, los PDF, el grafo y, más adelante, el MCP.

- **`Subject`:** `id`, `code`, `name`, `shortName`, `year`, `term`, `credits`, `teachers`, `links`, `assignments` y `units`.
- **`Note`:** `id`, `subjectId`, `section` (`theory`, `practice` o `loose`), `number`, `title`, `path` (en el repo), `updatedAt` (último commit), `headings`, `readingMinutes`, `images` y `markdown` (el original).
- **`Connection`:** `from`, `to`, `heading` (la sección de destino) y `count`.

## URLs

En español, porque las ve el usuario. Propuesta, a confirmar en la etapa 2:

- `/programacion-imperativa/`
- `/programacion-imperativa/02-datos/`
- `/redes-de-informacion/practica/04-bgp/`
- `/grafo/`

## Gráficos e imágenes

- **Imágenes:** las originales pesan unos 710 MB. Se convierten a WebP de hasta 1200 px y se sirven solo las convertidas.
- **Fórmulas:** SVG con MathJax, al compilar.
- **Mermaid:** SVG al compilar, con los colores `diagram-*`.
- **TikZ:** SVG con `pdflatex` y `pdftocairo`. El negro pasa a `currentColor` para que funcione en oscuro, y los `id` llevan un prefijo por gráfico para que no choquen.
- **Excalidraw:** el plugin de Obsidian puede guardar un SVG al lado de cada dibujo. Se usa ese archivo. Ignacio activa la opción; mientras no exista, la compilación avisa y saltea el dibujo.
- Cada resultado se guarda en `.cache/` con una clave que depende del contenido y de los estilos que usa.

## PDF

- A4, 11 pt, interlineado 1,7 y el nombre de la nota centrado, como la exportación actual. Márgenes laterales de 25,4 mm.
- **Encabezado en todas las páginas:** "Materia - Nota" a la izquierda, por ejemplo "Redes - 04. BGP", con una línea abajo. Sale solo de la materia y la nota; no se edita al bajar.
- **Pie:** número de página a la derecha, en 11 pt.
- **Sin el logo del ITBA**, aunque la exportación de Obsidian lo lleve: el sitio no es oficial.
- Las medidas salen de los plugins `better-export-pdf` y `export-pdf-fields` de `itba-notes`: márgenes de 27 mm arriba y 20 mm abajo; texto del encabezado en 8,5 pt, a 13,4 mm del borde; línea de 0,75 pt en `#666`, a 21 mm.
- Cuando cambia una nota se rehace solo su PDF. Si cambia el formato, se rehacen todos.
- Siempre en tema claro. Las filas de tabla no se cortan entre páginas, y ningún título queda solo al final de una.

## Fallas que cortan la compilación

- Un link o una imagen que no existe.
- Un TikZ o un Mermaid que no compila.
- Dos notas con la misma URL.

El mensaje dice el archivo y la línea. Una fórmula inválida avisa, pero no corta.

## Por decidir

- Dominio. Hasta entonces, la dirección gratis de Cloudflare.

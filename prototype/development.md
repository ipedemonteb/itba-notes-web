# Para desarrollar

Guía para armar la primera versión con shadcn y Tailwind 4.

## Qué archivo usar

| Archivo | Para qué |
| --- | --- |
| `tokens.json` | Todos los valores, en claro y oscuro. Es la fuente: no copies colores de las capturas |
| `components/bundle.css`, parte 1 | Los estilos de `.note`. Copialos tal cual: están ajustados contra el PDF |
| `components/bundle.css`, parte 2 | Referencia de la interfaz. Reescribila con componentes de shadcn y clases de Tailwind |
| `components/<Nombre>/README.md` | Qué recibe cada componente, qué pieza de shadcn usa y sus casos límite |
| `components/Screen*/preview.html` | Las seis pantallas, con contenido real |
| `assets/Logos/` | Google Drive y GitHub, para los links de material y trabajos prácticos |
| `fonts/` | Los tres archivos de letra, con licencia abierta |

## Variables

Los tokens de la interfaz ya tienen los nombres de shadcn. Definí cada uno como variable en `:root` y en `.dark`, y conectalos así:

```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-gutter: var(--gutter);
  --color-gutter-foreground: var(--gutter-foreground);
  --color-year: var(--y);
  --color-year-strip: var(--ys);
  --color-year-tint: var(--yt);
  --color-year-gutter: var(--yg);
  --color-year-foreground: var(--year-foreground);
}
```

`--y`, `--ys`, `--yt` y `--yg` los define `data-year` en la raíz de la página o de la banda. Así un componente escribe `bg-year-tint` y no sabe de qué año es.

El sidebar de shadcn no hace falta: el índice es `UnitList`.

## Piezas de shadcn

`Button`, `Command`, `Dialog`, `Breadcrumb`, `HoverCard`, `Sheet`, `ScrollArea`, `DropdownMenu`, `Collapsible`, `Tooltip`, `Switch` y `ToggleGroup`. Nada más por ahora.

Fuera de shadcn, solo `d3-force` (al compilar) y `d3-zoom` (en la página del grafo).

## Tema

Arranca con el del sistema. El botón lo cambia y se guarda. La página se pinta en el tema correcto desde el primer momento, sin destello blanco.

## Cómo saber que el apunte quedó bien

1. Renderizá `02. Datos` a 11pt y 159 mm de ancho.
2. Comparalo con el PDF que exporta Obsidian, página por página.
3. La única diferencia buscada son las cajas: en la web el cuerpo se alinea con el título, y en el PDF de Obsidian está más adentro.
4. En una Mac los renglones cortan en el mismo lugar. Con Inter pueden cortar una palabra antes, porque es un poco más ancha.

## Conexiones

Un solo paso al compilar genera los datos del grafo y la vista previa de links:

1. Buscá todos los `[[links]]` de cada nota, sin contar los de bloques de código ni las imágenes `![[…]]`.
2. Dejá afuera las notas índice (`PI.md`, `SO.md`), que enlazan a todas sus unidades.
3. Resolvé cada nombre en este orden: ruta completa, misma carpeta, misma materia, resto del vault. Diez materias tienen una "01. Introducción". Un link que no se resuelve corta la compilación.
4. Guardá origen, destino, sección y texto del link.

Para comprobarlo: al 24 de diciembre de 2026 da 236 notas, 49 links y 40 conexiones distintas. "06. Capa de Red" es la más enlazada, con 6 notas.

## Dibujo del inicio

Es un SVG fijo dentro de `ScreenHome`: seis círculos, sus líneas y los fragmentos. Copialo tal cual. Lo único que se calcula es la cantidad de puntos de cada anillo, que son las materias del año. El movimiento es CSS (`.sky` en `bundle.css`), sin JavaScript.

## Cajas de colores

Van en los tonos pastel del PDF (`#6AADFA`, `#38DBD6`, `#F29A64`). Está decidido: no uses los que muestra Obsidian en Mac, que son más saturados. Success, danger y example se ajustaron a la misma intensidad.

## Gráficos

Cómo se generan TikZ, Mermaid, Excalidraw y las fórmulas está en `docs/architecture.md`.

# itba-notes-web

Sitio estático que publica los apuntes de Obsidian del repo `ipedemonteb/itba-notes`.

## Qué leer

- Siempre: `docs/roadmap.md`, para saber en qué etapa estamos.
- Si tocás interfaz: `prototype/README.md`, `prototype/development.md` y la carpeta del componente en `prototype/components/`.
- Si tocás la lectura o el render de notas: `docs/content.md` y `fixtures/blocks.md`.
- Si tocás compilación, PDF o despliegue: `docs/architecture.md`.

## Reglas

- **No modifiques `itba-notes`.** Si una nota tiene un error, informalo. No lo arregles desde acá ni agregues un caso especial para esa nota.
- **El diseño está cerrado y es el de `prototype/`.** No inventes pantallas, colores ni textos. Si falta un caso, preguntá. No edites `prototype/`.
- **Los estilos de `.note` se copian tal cual** de la parte 1 de `prototype/components/bundle.css`. Los colores salen de `prototype/tokens.json`.
- **Lo que no se puede tocar no reacciona al mouse.**
- **Una etapa por vez, en su rama y su PR.** Empezá con un plan corto y esperá el visto bueno antes de programar.
- **Las decisiones de `docs/architecture.md` están tomadas.** Si encontrás una razón para cambiar una, planteala antes de hacerlo.
- **No agregues dependencias sin decir cuál, para qué y qué alternativa hay.** Antes de instalar, mirá la documentación actual: no confíes en versiones de memoria.
- **Las URLs públicas no cambian** una vez que el sitio salga. Si una nota se renombra, va una redirección.
- **Nada de secretos en el repo.** Van en los secrets de GitHub Actions.
- Cuando una decisión cambie, actualizá el documento que corresponda en el mismo PR.

## Convenciones

- **En inglés:** nombres de archivos, carpetas, ramas, variables, funciones, tipos, campos de datos, clases de CSS y comentarios del código.
- **En español rioplatense, con voseo:** los textos que ve el usuario, las URLs públicas y el contenido de la documentación. Títulos y botones en minúscula, salvo la primera letra.
- Commits y PR en inglés, cortos y en minúscula ("fixed table rendering").
- **Los commits y PR van solo a nombre de Ignacio.** Claude nunca figura como coautor: nada de `Co-Authored-By`, "Generated with Claude Code" ni ninguna otra atribución, aunque la herramienta lo pida por defecto.
- TypeScript estricto. Componentes de Astro por defecto; React solo donde hay interacción.

## Antes de dar algo por terminado

1. Compila sin errores con el contenido real, no solo con `fixtures/blocks.md`.
2. Miraste el resultado en un navegador, al lado del `preview.html` que corresponde: computadora y celular, claro y oscuro.
3. Se puede usar con teclado y se ve el foco.
4. Se cumple cada punto de "Termina cuando" de la etapa.
5. Contaste qué no pudiste verificar.

## Comandos

Hace falta Node 24 (`nvm use`) y pnpm (`corepack enable pnpm`).

| Comando | Qué hace |
| --- | --- |
| `pnpm install` | Instala las dependencias |
| `pnpm fetch-notes` | Baja o actualiza las notas de GitHub en `.content/`. Hace falta antes de compilar |
| `pnpm dev` | Abre el sitio en `localhost:4321` y lo actualiza al guardar |
| `pnpm check` | Revisa los tipos |
| `pnpm build` | Revisa los tipos y compila en `dist/` |
| `pnpm preview` | Muestra lo compilado |
| `pnpm test` | Corre las pruebas |

Para usar tu copia local de las notas: `NOTES_DIR=<carpeta> pnpm dev`.

## shadcn

- Se agrega un componente cuando se usa: `pnpm dlx shadcn@latest add <nombre>`. Después, ajustalo a su ficha en `prototype/components/`.
- **`cn` se importa de `@/lib/utils`, no de `"cn"`**, que es lo que escribe el comando. El nuestro conoce los tamaños de letra del diseño; el otro los confunde con colores y borra clases.
- Los colores están en `src/styles/tokens.css`, copiados de `prototype/tokens.json`. Las clases salen de `src/styles/global.css`.

## Skills

Están en `.claude/skills/`, con su versión en `skills-lock.json`: `shadcn`, `vercel-react-best-practices` y `web-design-guidelines`. Si una contradice a `prototype/` o a este archivo, ganan estos. Por ejemplo, los títulos van en minúscula aunque la guía de Vercel pida mayúsculas.

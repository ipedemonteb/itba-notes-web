# ITBA Notes

Sitio web de los apuntes de Ingeniería Informática del ITBA que están en [itba-notes](https://github.com/ipedemonteb/itba-notes). Se pueden leer, buscar y bajar en PDF, sin clonar el repo ni instalar Obsidian.

No es un sitio oficial del ITBA.

- Qué hace el sitio: `docs/product.md`
- Cómo está armado: `docs/architecture.md`
- Cómo son las notas que lee: `docs/content.md`
- Orden de trabajo: `docs/roadmap.md`
- Diseño: abrir `prototype/index.html` en el navegador

## Desarrollo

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

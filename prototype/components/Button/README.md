Botones: violeta para la acción de la pantalla, gris para las demás, sin fondo para las menores.

**shadcn:** `Button` con `default`, `secondary`, `ghost` y tamaño `icon`. No uses `outline` ni `link`.

- Como mucho, un botón violeta por pantalla. El inicio y el apunte no llevan ninguno: ahí lo principal es buscar y leer.
- Tamaño chico (`sm`, 32px) para acciones que acompañan al contenido, como "PDF" o mostrar y ocultar el índice.
- Alto 40px; en celular el área táctil es de 44px.
- El texto dice qué pasa: "Descargar PDF", no "Descargar". Los botones de solo ícono llevan `aria-label` y `Tooltip`.

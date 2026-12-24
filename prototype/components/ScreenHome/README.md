Inicio: el buscador es el centro de un grafo, con un círculo por año. Debajo, todas las materias.

- **Un círculo por año**, con los mismos colores que la lista de abajo y el mismo dibujo que la página del grafo. Los puntos del anillo son las materias de ese año.
- **Adentro va un solo fragmento**, sacado de una nota de ese año. Son dos de código, dos fórmulas y dos grafos: `int *p`, `mov eax,1`, un árbol de procesos, un promedio, una red y la función softmax. Nada de texto para leer.
- **Es un dibujo:** no se puede tocar y no reacciona al mouse (`pointer-events: none`, `aria-hidden`). Lo único que reacciona es el buscador.
- **Al pasar el mouse por el buscador o enfocarlo**, las líneas que llegan a él toman el color de su año.
- **Movimiento:** los anillos giran una vuelta cada 140 segundos y, cada tanto, un pulso va de un círculo al buscador. Con movimiento reducido queda quieto.
- El dibujo mide 1600px, va centrado y se corta en los bordes: no se achica. Por debajo de 900px, ver `ScreenMobile`.
- Debajo va `YearList`, de 912px.

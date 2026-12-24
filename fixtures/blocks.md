Esta nota junta la sintaxis que usan los apuntes y las rarezas que ya rompieron algo. No se publica. Cada sección dice qué se tiene que ver. Los links apuntan a notas reales de `itba-notes`.

## Saltos de línea

Primera línea.
Segunda línea: tiene que quedar abajo, no pegada a la anterior.

## Separador pegado

Este párrafo es texto común, no un título.
---
Arriba de esta línea hay un separador.

## Tabla con texto pegado

| Secuencia | Significado |
| :-- | --: |
| `\n` | Nueva línea |
| `\t` | Tabulador |
Este texto va fuera de la tabla. Las celdas van centradas, aunque el Markdown diga otra cosa.

## Link dentro de una tabla

| Tema | Nota |
| --- | --- |
| Red | [[06. Capa de Red\|Capa de red]] |
| Sin escapar | [[02. HTTP|HTTP]] |

La tabla tiene dos columnas.

## Links

[[02. Datos]], [[02. Datos|con otro texto]], [[06. Capa de Red#Superredes|a una sección]] y [[04. Cuarto Año/72.41 - Base de Datos II/Teoría/01. Introducción|con la ruta completa]].

## Cajas

>[!INFO] Sin espacio después del signo
>El cuerpo empieza en la misma línea que el título.

> [!tip] Con espacio
> Tiene **negrita**, `código` y una lista:
> - Uno
> - Dos

> [!warning]
> Sin título: se muestra "Warning".

> [!info]- Plegada, con una tabla adentro
> | A | B |
> | --- | --- |
> | 1 | 2 |

>[!INFO] Con un diagrama adentro
>```mermaid
>flowchart LR
>    A[Uno] --> B[Dos]
>    style B fill:#7fbf7f
>```

## Código

```C
// El lenguaje viene en mayúscula
enum dias { LUNES = 0, MARTES };
#define MAX 10
```

```
Sin lenguaje, con <etiquetas> y $signos$ que no son fórmulas
```

En línea: `int *p`, `<user>` y `a | b`.

## Fórmulas

En línea, $T_0/2 + T_1/2$, y en bloque:
$$\texttt{float} \leq \texttt{double} \leq \texttt{long double}$$

Con signo de pesos adentro: $\text{Call} = \$21{,}43$.

## Signos de pesos que no son fórmulas

Cuesta $100 y después $200.

La clave va entre 1 y 26 ($cantidad de letras - 1).

## Texto con forma de etiqueta

El campo <user> se tiene que leer, igual que <url-pattern>. En cambio, H<sub>2</sub>O y <kbd>Ctrl</kbd> llevan formato.

## Imagen

![[example.webp|center|465]]

## TikZ con un espacio de más

```tikz
\begin {document}
\begin{tikzpicture}
  \draw[black, thick] (0,0) -- (3,0) -- (3,2) -- cycle;
  \node at (1.5,-0.4) {Texto};
\end{tikzpicture}
\end{document}
```

## Mermaid

```mermaid
flowchart TD
    A((A)) --- B((B))
    A --- C((C))
```

## Título con emoji 📋

El emoji no va en la dirección ni en el índice.

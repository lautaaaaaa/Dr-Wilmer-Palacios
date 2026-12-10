# Antes y después de la portada

Las ocho fotos que usan los cuatro sliders de la home. Están acá y no en
`assets/casos/` a propósito: la galería usa sus propios archivos, así que
tocar estos no cambia nada de la galería, y al revés.

| # | ángulo | procedimiento | archivo original | medida |
|---|---|---|---|---|
| 1 | frente | rinoplastia primaria (caso 01) | `assets/casos/Caso01a.jpg` | 585 × 923 |
| 2 | tres cuartos | rinoplastia secundaria con injerto costal (caso 02) | `assets/casos/Caso02b.jpg` | 585 × 877 |
| 3 | perfil | rinoseptoplastia secundaria (caso 11) | `assets/casos/Caso11c.jpg` | 960 × 1279 |
| 4 | base nasal | rinoseptoplastia primaria (caso 12) | `assets/casos/Caso12d.jpg` | 994 × 1325 |

Cada original del Dr. trae el antes y el después pegados en una sola
imagen, el antes a la izquierda. Estas ocho son esas mismas fotos
partidas al medio y **nada más**: no están recortadas ni reencuadradas,
y conservan la resolución y el encuadre completos del archivo que mandó
el Dr. Se guardaron con calidad 92 para que aguanten un reprocesado.

## Para reemplazarlas

Pisá el archivo con el mismo nombre y listo, el HTML no hay que tocarlo.
Dos cosas a tener en cuenta:

- El slider recorta a **4:5** (`aspect-ratio` en `.ba-slider`, styles.css)
  con `object-fit: cover`, así que de una foto más angosta que 4:5 se ve
  la franja del medio y se pierden arriba y abajo. Si el recorte lo hacés
  vos en el archivo, dejalo ya en 4:5 y se ve entero.
- El antes y el después de un mismo caso tienen que quedar con el **mismo
  encuadre entre sí**, o la cara da un salto al cruzar la línea del
  slider. Ojo que no alcanza con recortar los dos igual: el Dr. arma cada
  foto pegando dos tomas que no siempre están a la misma distancia ni a
  la misma altura, así que a veces hay que correr y escalar un lado
  respecto del otro. Las referencias que mejor funcionan son la línea de
  las cejas, los ojos y, si se ven, los aros.

Si alguna vez hay que rehacerlas desde cero, salen de partir al medio el
archivo de `assets/casos/` que dice la tabla.

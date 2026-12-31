# Imágenes para las guías

Cada guía tendrá una imagen propia creada con Google Flow. Para que el portal se reconozca como una sola marca, repetiremos el mismo criterio visual y cambiaremos la escena según el tema del artículo.

## Criterio visual común

- Fotografía editorial natural y realista, con luz suave y colores tierra, verdes apagados y tonos cálidos.
- Entornos rurales mediterráneos habitados y creíbles; herramientas y animales deben verse naturales, sin aspecto de catálogo.
- Composición horizontal 16:9, con espacio visual suficiente para recortar en móvil.
- Sin texto, logotipos, marcas de agua ni elementos gráficos añadidos.
- La escena debe representar el tema concreto de la guía, sin intentar meter varios temas en una sola imagen.

## Texto base para Flow

> Fotografía editorial natural y realista para un portal práctico sobre agricultura, autosuficiencia y vida rural. Escena: [describir aquí la acción o el tema concreto del artículo]. Entorno rural mediterráneo creíble, luz natural suave, paleta de verdes apagados, tierra y tonos cálidos. Composición horizontal 16:9, encuadre limpio y detallado, aspecto documental cuidado. Sin texto, letras, logotipos ni marcas de agua.

## Guardar y conectar la imagen

1. Genera una imagen específica para el artículo en Google Flow usando el texto base y describiendo la escena.
2. Guarda el archivo final en `public/images/guias/` con un nombre corto basado en el artículo, por ejemplo `preparar-compost.webp`.
3. En el registro de ese artículo en `src/data/articles.ts`, usa `/images/guias/preparar-compost.webp` en `image` y describe la escena en `imageAlt`.
4. Comprueba que la imagen aparece en la portada de la guía y que el texto alternativo explica lo que se ve.

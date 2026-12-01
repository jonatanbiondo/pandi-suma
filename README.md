# Pandi y los números

Juego web educativo en español para aprender los números del 1 al 10, pensado para una persona con baja visión y dificultades de motricidad fina. Funciona en tablet y PC, con toque o mouse.

Abrí `index.html` en el navegador, o entrá a https://pandi-suma.vercel.app.

## Instalar como app y jugar sin internet
El juego es una PWA: la primera vez que se abre con internet queda guardado en el dispositivo (página, tipografía e íconos) y después funciona sin conexión.
- **Android (Chrome)**: menú ⋮ → «Instalar app» o «Agregar a la pantalla principal». Se abre a pantalla completa, con el ícono de Pandi.
- **iPhone / iPad (Safari)**: botón Compartir → «Agregar a inicio».
- **PC (Chrome o Edge)**: ícono de instalar en la barra de direcciones.

Cuando se publica una versión nueva, el juego la descarga en segundo plano la próxima vez que se abre con internet y la usa a partir de la apertura siguiente.

Archivos de la PWA: `manifest.webmanifest`, `sw.js` (service worker), `icons/` y `fonts/` (Atkinson Hyperlegible, licencia SIL OFL, incluida para no depender de Google Fonts).

## Modos
- **Conocer**: muestra un número gigante y un marco de diez con círculos. La voz dice el número y cuenta los círculos mientras se iluminan. Tocar cualquier parte de la pantalla pasa al siguiente.
- **Encontrar**: la voz pregunta "¿Dónde está el cuatro?" y aparecen 2 o 3 botones enormes. Sin tiempo límite ni penalización: si se equivoca, la voz dice qué número tocó y ese botón se apaga.

- **Contar**: aparecen objetos grandes (estrellas, pelotas, manzanas o flores) y la voz pregunta "¿Cuántas estrellas hay?". Se responde tocando uno de 2 o 3 números enormes. Tocar los objetos hace que la voz los cuente en voz alta mientras se iluminan y se numeran. Si se equivoca, la voz cuenta junto con el jugador.
  - Nivel 1: hasta 3 · Nivel 2: hasta 5 · Nivel 3: hasta 10.
- **Sumar**: dos grupos de objetos en cajas separadas (amarillo + celeste, o negro + azul) con el número debajo de cada uno. La voz dice "Tres manzanas, y dos manzanas más. ¿Cuántas son en total?". Tocar los objetos los cuenta todos seguidos. Al acertar se ve y se escucha la cuenta: "3 + 2 = 5".
  - Nivel 1: sumar uno (hasta 5) · Nivel 2: sumas hasta 5 · Nivel 3: sumas hasta 10 (cada grupo hasta 5).
- El juego sube de nivel solo cada 5 aciertos al primer intento (se puede apagar y elegir el nivel en Ajustes).

## Personajes
Gatitos originales dibujados en SVG dentro del juego, con contorno grueso que cambia con el esquema de colores:
- **Pandi** (blanco y negro como un oso panda, pañuelo amarillo): bienvenida y Conocer.
- **Mandarina** (naranja rayada): Encontrar.
- **Nube** (gris claro con moño azul): Contar.
- **Fresita** (rosa con flor en la oreja): Sumar.
- **Parchecito** (gatito de tela hecho con retazos: cara amarilla con costuras, cuerpo a rayas naranja, verde, rosa y lila): está en la pantalla de inicio y llega a festejar cuando hay 3 aciertos seguidos.

El guía de cada modo está arriba, junto a las estrellas: salta contento al acertar y ladea la cabeza al equivocarse. Tocarlo hace que se presente con la voz. En los festejos aparece grande; cada 5 estrellas o al subir de nivel bailan los cinco juntos.

## Rachas
En Encontrar, Contar y Sumar, tres círculos junto a las estrellas se llenan con cada acierto seguido (un error los vacía).
- 1 acierto: chispas alrededor de la respuesta y una ola de estrellas.
- 2 seguidas: más chispas, un anillo, dos olas de estrellas y un poco de confeti.
- 3 o más: chispas grandes, tres olas de estrellas, lluvia de confeti, los gatitos bailan y llega Parchecito ("¡Vino Parchecito a festejar!").
- La voz no dice cuántas seguidas van, para no mezclarlo con los números del juego; solo dice "¡Muy bien!" como siempre.
- Los efectos son grandes, con contorno y movimiento lento, sin destellos ni parpadeos. Con "reducir movimiento" activado en el sistema no se muestran.

## Accesibilidad
- Alto contraste (amarillo sobre azul, o negro sobre blanco), tipografía Atkinson Hyperlegible.
- Toques tolerantes: se activa al apoyar el dedo y se ignoran los toques repetidos durante 0,65 s.
- Pantallas bajitas en horizontal (por ejemplo una Samsung A7 Lite acostada): en Contar y Sumar las respuestas pasan a una bandeja a la derecha para que los objetos usen todo el alto.
- Ajustes para adultos (engranaje): rango 1–5 o 1–10, nivel de Contar y de Sumar, subir de nivel solo, cantidad de respuestas, velocidad de la voz, colores.

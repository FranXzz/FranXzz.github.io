/**
 * IDs de los uploads HTML5 de itch.io que se juegan en el Arcade.
 *
 * Cada vez que subes un build nuevo desde la web de itch.io se crea un upload nuevo
 * y su ID cambia. Para actualizarlo: en itch.io abre el juego > Edit game >
 * en el upload HTML5 pulsa "Embed" (o abre "Run game" y mira la URL
 * .../html/<ID>/...) y copia el número aquí.
 *
 * Para que el ID no cambie nunca, sube los builds con butler siempre al mismo canal:
 *   butler push <carpeta-del-build> fraanxzz/desertionescapefromduty:html5
 * Cada push a ese canal actualiza el mismo upload, así que el ID se mantiene.
 */
export const itchUploads = {
  'rotten-rails': 21201176,
  desertion: 21487775,
} as const;

export const itchEmbed = (uploadId: number) => `https://itch.io/embed-upload/${uploadId}?color=141412`;

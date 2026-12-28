/** Diálogo con las imágenes del espécimen oficial del DNI (datos de prueba). */
export function createExampleDialog({ trigger, dialog }) {
  trigger.addEventListener('click', () => dialog.showModal());

  dialog.addEventListener('click', (e) => {
    // Cerrar con el botón o al pulsar fuera del contenido (sobre el backdrop)
    if (e.target.closest('[data-close]') || e.target === dialog) dialog.close();
  });

  // Bloquear el scroll de la página mientras está abierto
  const lock = (on) => document.documentElement.classList.toggle('overflow-hidden', on);
  dialog.addEventListener('close', () => lock(false));
  trigger.addEventListener('click', () => lock(true));
}

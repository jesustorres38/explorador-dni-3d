/**
 * Estado global mínimo de la página.
 *  - selectedId: parte seleccionada (o null)
 */
const state = { selectedId: null };
const listeners = new Set();

export function setState(patch) {
  let changed = false;
  for (const [key, value] of Object.entries(patch)) {
    if (state[key] !== value) {
      state[key] = value;
      changed = true;
    }
  }
  if (changed) listeners.forEach((fn) => fn(state));
}

/** Se suscribe a cambios. Devuelve una función para darse de baja. */
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** sessionStorage que no rompe la web si el navegador lo bloquea (SecurityError). */
export const session = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Sin almacenamiento: la puerta volverá a salir en la siguiente visita.
    }
  },
};

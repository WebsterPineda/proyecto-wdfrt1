const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error('VITE_API_URL no se ha definido en el ambiente');
}

export { API_URL };

/**
 * Timeout por defecto para la aplicación
 * @type {number}
 */
export const DEFAULT_TIMEOUT = 10_000;

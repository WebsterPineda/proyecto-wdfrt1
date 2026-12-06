import {API_URL, DEFAULT_TIMEOUT} from "@/config/http.js";

/**
 * Función auxiliar para validar las respuestas de peticiones
 * HTTP mediante el encadenamiento de promesas.
 *
 * @param {Response} rsp - Respuesta recibida mediante fetch.
 * @returns {Response} Cuerpo de la respuesta procesada.
 */
const parseResponse = (rsp) => {
  if (!rsp.ok) {
    throw new Error(`Error HTTP, código recibido no pertenece al rango 2xx. [${rsp.status}]`);
  }

  return rsp;
};

/**
 * Ejecutor de peticiones HTTP a través de API fetch
 *
 * @param {string} path - Ruta del recurso a ejecutar
 * @param {{}} options - Opciones a utilizar para la comunicación con API
 * @returns {Promise<Response>} Devuelve el cuerpo de la respuesta recibida ya procesada.
 */
export function request (path, options = {}) {
  const {
    signal,
    timeout = DEFAULT_TIMEOUT,
    ...fetchOptions
  } = options;

  const timeoutSignal = AbortSignal.timeout(timeout);

  const requestSignal = signal
    ? AbortSignal.any([signal, timeoutSignal])
    : timeoutSignal;

  return fetch (`${API_URL}${path}`, {
    ...fetchOptions,
    signal: requestSignal
  })
    .then(parseResponse);
}

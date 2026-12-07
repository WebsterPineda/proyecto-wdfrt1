import {request} from "@/api/HttpClient.js";

const RESOURCE_PATH = "/users";

export function getUsers(signal) {
  return request(RESOURCE_PATH, { signal })
    .then(rsp => rsp.json());
}

/**
 * Obtiene los datos del usuario especificado
 *
 * @param {AbortSignal} signal - Señal para cancelación de proceso
 * @param {number|string} userId - ID de usuario a consultar
 * @returns {Promise<{id: number, name: string}>} Datos del usuario.
 */
export function getUser(signal, userId) {
  return request(`${RESOURCE_PATH}/${encodeURIComponent(userId)}`, { signal })
    .then(rsp => rsp.json());
}

import {request} from "@/api/HttpClient.js";

const RESOURCE_PATH = "/posts";

/**
 * Publicación devuelta por JSONPlaceholder.
 * @typedef {object} Post
 * @property {number} id - Identificador de la publicación.
 * @property {number} userId - Identificador del autor.
 * @property {string} title - Título de la publicación.
 * @property {string} body - Contenido de la publicación.
 */

/**
 * Obtiene todas las publicaciones o las de un usuario.
 * @param {AbortSignal} [signal] - Señal para cancelar la solicitud.
 * @param {string} [userId] - Identificador del autor para filtrar el listado.
 * @returns {Promise<Post[]>} Publicaciones devueltas por la API.
 */
export function getPosts(signal, userId) {
  const path = userId
    ? `${RESOURCE_PATH}?${new URLSearchParams({userId})}`
    : RESOURCE_PATH;

  return request(path, {signal}).then(response => response.json());
}

/** Creates a post. JSONPlaceholder returns a simulated result without persisting it. */
export function createPost(signal, post) {
  return request(RESOURCE_PATH, {
    method: "POST",
    headers: {"Content-Type": "application/json; charset=UTF-8"},
    body: JSON.stringify(post),
    signal,
  }).then(response => response.json());
}

/** Updates the editable fields of a post. */
export function updatePost(signal, id, post) {
  return request(`${RESOURCE_PATH}/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: {"Content-Type": "application/json; charset=UTF-8"},
    body: JSON.stringify(post),
    signal,
  }).then(response => response.json());
}

/** Deletes a post. JSONPlaceholder returns a simulated result without persisting it. */
export function deletePost(signal, id) {
  return request(`${RESOURCE_PATH}/${encodeURIComponent(id)}`, {
    method: "DELETE",
    signal,
  });
}

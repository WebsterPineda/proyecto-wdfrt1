import {useEffect, useState} from "react";
import {Link, useSearchParams} from "react-router";
import {LoadingModal} from "@/components/loading-modal/LoadingModal.jsx";
import {getPosts} from "@/services/PostService.js";
import {getUser} from "@/services/UserService.js";

/**
 * Muestra las publicaciones con el filtro de autor indicado en la URL.
 */
export function Posts() {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId") || undefined;
  return <PostList key={userId ?? ""} userId={userId}/>;
}

/**
 * Carga y muestra las publicaciones y los nombres de sus autores.
 * @param {{userId?: string}} props - Filtro opcional del listado.
 */
function PostList({userId}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [authorNames, setAuthorNames] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const {signal} = controller;

    async function loadAuthors(ids) {
      const results = await Promise.allSettled(ids.map(id => getUser(signal, id)));
      if (signal.aborted) return;

      const names = {};
      for (const result of results) {
        if (result.status === "fulfilled") {
          const {id, name} = result.value;
          names[id] = name;
        }
      }
      setAuthorNames(names);
    }

    if (userId) void loadAuthors([userId]);

    getPosts(signal, userId)
      .then(data => {
        if (signal.aborted) return;

        setPosts(data);
        if (!userId) void loadAuthors([...new Set(data.map(post => post.userId))]);
      })
      .catch(() => {
        if (!signal.aborted) setError(true);
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [userId]);

  const authorName = Object.hasOwn(authorNames, userId) ? authorNames[userId] : undefined;


  return (
    <>
      <header className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
        <div>
          <h1 className="h2">
            {authorName ? `Publicaciones de ${authorName}` : "Publicaciones"}
          </h1>
          <nav aria-label="Navegación de publicaciones" className="d-flex flex-wrap gap-3">
            {userId && <Link to="/posts">Todas las publicaciones</Link>}
          </nav>
        </div>
        <button type="button" className="btn btn-primary" disabled>Crear publicación</button>
      </header>

      <LoadingModal loading={loading} message="Cargando publicaciones...">
        <div className="d-grid gap-3 py-2" style={{minHeight: loading ? "10rem" : undefined}}>
          {error && (
            <p className="alert alert-danger mb-0" role="alert">
              No fue posible cargar el listado de publicaciones.
            </p>
          )}
          {!loading && !error && posts.length === 0 && (
            <p className="text-body-secondary mb-0">No se encontraron publicaciones.</p>
          )}
          {posts.map(post => (
            <article key={post.id} className="card">
              <div className="card-body">
                <h2 className="h5 card-title text-break">{post.title}</h2>
                <p className="small text-body-secondary">
                  {authorNames[post.userId] ?? "Autor sin identificar"}
                </p>
                <p className="card-text text-break" style={{whiteSpace: "pre-line"}}>{post.body}</p>
              </div>
              <div className="card-footer d-flex flex-wrap gap-2">
                <button type="button" className="btn btn-outline-primary btn-sm" disabled>Editar</button>
                <button type="button" className="btn btn-outline-danger btn-sm" disabled>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </LoadingModal>
    </>
  );
}

import {useEffect, useState} from "react";
import {Link, useSearchParams} from "react-router";
import {LoadingModal} from "@/components/loading-modal/LoadingModal.jsx";
import {createPost, deletePost, getPosts, updatePost} from "@/services/PostService.js";
import {getUser, getUsers} from "@/services/UserService.js";
import {PostForm} from "@/components/post-form/PostForm.jsx";
import {ConfirmationModal} from "@/components/confirmation-modal/ConfirmationModal.jsx";

const EMPTY_POSTS = [];
const NOOP = () => {};

/**
 * Muestra las publicaciones con el filtro de autor indicado en la URL.
 */
export function Posts({createdPosts = EMPTY_POSTS, deletedPostKeys = EMPTY_POSTS, onPostCreated = NOOP, onPostUpdated = NOOP, onPostDeleted = NOOP}) {
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId") || undefined;
  return <PostList key={userId ?? ""} userId={userId} createdPosts={createdPosts} deletedPostKeys={deletedPostKeys} onPostCreated={onPostCreated} onPostUpdated={onPostUpdated} onPostDeleted={onPostDeleted}/>;
}

/**
 * Carga y muestra las publicaciones y los nombres de sus autores.
 * @param {{userId?: string}} props - Filtro opcional del listado.
 */
function PostList({userId, createdPosts, deletedPostKeys, onPostCreated, onPostUpdated, onPostDeleted}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [authorNames, setAuthorNames] = useState({});
  const [formOpen, setFormOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [usersError, setUsersError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editError, setEditError] = useState("");
  const [editSaving, setEditSaving] = useState(false);
  const [deletingPost, setDeletingPost] = useState(null);
  const deleteSaving = Boolean(deletingPost);

  async function submitEdit(payload) {
    setEditSaving(true);
    setEditError("");
    try {
      const updated = editingPost.clientKey
        ? {...editingPost, ...payload}
        : {...editingPost, ...(await updatePost(undefined, editingPost.id, payload))};
      onPostUpdated(updated);
      setPosts(current => current.map(post => post.id === updated.id ? {...post, ...updated} : post));
      setEditingPost(null);
    } catch (requestError) {
      console.error("Failed to update post", requestError);
      setEditError("No pudimos guardar los cambios. Intenta de nuevo.");
    } finally {
      setEditSaving(false);
    }
  }

  function openForm() {
    setFormOpen(true);
    setUsersLoading(true);
    setUsersError(false);
    getUsers().then(setUsers).catch(requestError => {
      console.error("Failed to load users for post creation", requestError);
      setUsersError(true);
    }).finally(() => setUsersLoading(false));
  }

  async function submitPost(payload) {
    setSaving(true);
    setSaveError("");
    try {
      const post = await createPost(undefined, payload);
      onPostCreated({...post, clientKey: crypto.randomUUID()});
      setFormOpen(false);
    } catch (requestError) {
      console.error("Failed to create post", requestError);
      setSaveError("No pudimos crear la publicación. Tus cambios siguen en el formulario. Intenta de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    const {signal} = controller;

    async function loadAuthors(ids) {
      const results = await Promise.allSettled(ids.map(id => getUser(signal, id)));
      if (signal.aborted) {
        return;
      }

      const names = {};
      for (const result of results) {
        if (result.status === "fulfilled") {
          const {id, name} = result.value;
          names[id] = name;
        }
      }
      setAuthorNames(names);
    }

    if (userId) {
      void loadAuthors([userId]);
    }

    getPosts(signal, userId)
      .then(data => {
        if (signal.aborted) {
          return data;
        }

        setPosts(data);
        if (!userId) {
          void loadAuthors([...new Set(data.map(post => post.userId))]);
        }
        return data;
      })
      .catch(() => {
        if (!signal.aborted) {
          setError(true);
        }
      })
      .finally(() => {
        if (!signal.aborted) {
          setLoading(false);
        }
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
        <button type="button" className="btn btn-primary" onClick={openForm} disabled={Boolean(editingPost)}>Crear publicación</button>
      </header>
      {formOpen && (usersLoading ? <output>Cargando autores...</output> : usersError ? <div className="alert alert-danger" role="alert">No pudimos cargar los autores. <button className="btn btn-link" onClick={openForm}>Intenta de nuevo</button></div> : <PostForm initialValues={{title: "", body: "", userId: users.some(user => String(user.id) === userId) ? userId : ""}} users={users} onSubmit={submitPost} onCancel={() => setFormOpen(false)} submitting={saving} submitError={saveError}/>) }
      <output className="visually-hidden" aria-live="polite"></output>
      {deletingPost && <ConfirmationModal title="Eliminar publicación" message={`¿Seguro que quieres eliminar “${deletingPost.title}”?`} confirmLabel="Eliminar" confirmingLabel="Eliminando..." onCancel={() => setDeletingPost(null)} onConfirm={() => deletingPost.clientKey ? Promise.resolve() : deletePost(undefined, deletingPost.id)} onConfirmed={() => {
        onPostDeleted(deletingPost.clientKey ?? `server-${deletingPost.id}`);
        setDeletingPost(null);
        setPosts(current => current.filter(item => item.id !== deletingPost.id));
      }}/>}

      <LoadingModal loading={loading} message="Cargando publicaciones...">
        <div className="d-grid gap-3 py-2" style={{minHeight: loading ? "10rem" : undefined}}>
          {error && (
            <p className="alert alert-danger mb-0" role="alert">
              No fue posible cargar el listado de publicaciones.
            </p>
          )}
          {!loading && !error && posts.filter(post => !deletedPostKeys.includes(`server-${post.id}`)).length === 0 && createdPosts.filter(post => (!userId || String(post.userId) === String(userId)) && !deletedPostKeys.includes(post.clientKey)).length === 0 && (
            <p className="text-body-secondary mb-0">No se encontraron publicaciones.</p>
          )}
          {[...createdPosts.filter(post => (!userId || String(post.userId) === String(userId)) && !deletedPostKeys.includes(post.clientKey)), ...posts.filter(post => !deletedPostKeys.includes(`server-${post.id}`))].map(post => (
            <article key={post.clientKey ?? `server-${post.id}`} className="card">
              <div className="card-body">
                {editingPost?.id === post.id && <PostForm editing authorName={authorNames[post.userId]} initialValues={{title: post.title, body: post.body}} onSubmit={submitEdit} onCancel={() => setEditingPost(null)} submitting={editSaving} submitError={editError}/>}
                {editingPost?.id !== post.id && <>
                <h2 className="h5 card-title text-break">{post.title}</h2>
                <p className="small text-body-secondary">
                  {authorNames[post.userId] ?? "Autor sin identificar"}
                </p>
                <p className="card-text text-break" style={{whiteSpace: "pre-line"}}>{post.body}</p>
                </>}
              </div>
              <div className="card-footer d-flex flex-wrap gap-2">
                <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => { setEditError(""); setEditingPost(post); }} disabled={Boolean(editingPost) || formOpen}>Editar</button>
                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setDeletingPost(post)} disabled={Boolean(editingPost) || formOpen || deleteSaving}>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </LoadingModal>
    </>
  );
}

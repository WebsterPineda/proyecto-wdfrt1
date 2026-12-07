import {useState} from "react";

const EMPTY_USERS = [];

export function PostForm({initialValues, users = EMPTY_USERS, onSubmit, onCancel, submitting, submitError, editing = false, authorName}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  function update(event) {
    setValues(current => ({...current, [event.target.name]: event.target.value}));
    setErrors(current => ({...current, [event.target.name]: ""}));
  }

  function submit(event) {
    event.preventDefault();
    const title = values.title.trim();
    const body = values.body.trim();
    const userId = Number(values.userId);
    const nextErrors = {
      title: title ? "" : "Escribe un título.",
      body: body ? "" : "Escribe el contenido.",
      userId: editing || users.some(user => user.id === userId) ? "" : "Selecciona un autor válido.",
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }
    onSubmit(editing ? {title, body} : {title, body, userId});
  }

  return (
    <form className="card card-body mb-4" onSubmit={submit} noValidate>
      <h2 className="h4">{editing ? "Editar publicación" : "Crear publicación"}</h2>
      {submitError && <p className="alert alert-danger" role="alert">{submitError}</p>}
      {editing && <p className="text-body-secondary mb-2">Autor: {authorName ?? "Autor sin identificar"}</p>}
      <label className="form-label" htmlFor="post-title">Título</label>
      <input id="post-title" name="title" className={`form-control mb-2 ${errors.title ? "is-invalid" : ""}`} value={values.title} onChange={update} aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? "post-title-error" : undefined}/>
      {errors.title && <div id="post-title-error" className="invalid-feedback d-block">{errors.title}</div>}
      <label className="form-label" htmlFor="post-body">Contenido</label>
      <textarea id="post-body" name="body" className={`form-control mb-2 ${errors.body ? "is-invalid" : ""}`} rows="4" value={values.body} onChange={update} aria-invalid={Boolean(errors.body)} aria-describedby={errors.body ? "post-body-error" : undefined}/>
      {errors.body && <div id="post-body-error" className="invalid-feedback d-block">{errors.body}</div>}
      {!editing && <><label className="form-label" htmlFor="post-user">Autor</label>
      <select id="post-user" name="userId" className={`form-select mb-2 ${errors.userId ? "is-invalid" : ""}`} value={values.userId} onChange={update} aria-invalid={Boolean(errors.userId)} aria-describedby={errors.userId ? "post-user-error" : undefined}>
        <option value="">Selecciona un usuario</option>
        {users.map(user => <option key={user.id} value={user.id}>{user.name}</option>)}
      </select>
      {errors.userId && <div id="post-user-error" className="invalid-feedback d-block">{errors.userId}</div>}
      </>}
      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-primary" disabled={submitting || (!editing && users.length === 0)}>{submitting ? "Guardando..." : editing ? "Guardar cambios" : "Guardar"}</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onCancel} disabled={submitting}>Cancelar</button>
      </div>
    </form>
  );
}

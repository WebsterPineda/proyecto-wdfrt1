import {LoadingModal} from "@/components/loading-modal/LoadingModal.jsx";
import {useEffect, useState} from "react";
import {Link} from "react-router";
import {getUsers} from "@/services/UserService.js";

export function Users() {

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getUsers(controller.signal)
      .then(data => {
        if (!controller.signal.aborted) {
          setUsers(data);
        }
        return data;
      })
      .catch(err => {
        if (!controller.signal.aborted) {
          console.error("Error al intentar cargar usuarios:", err);
          setError("No fue posible cargar el listado de usuarios.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      })
    return () => controller.abort();
  }, []);

  return (
    <>
      <header className="mb-3 mb-md-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <h2 className="mb-1">Usuarios</h2>
      </header>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <section aria-labelledby="usrs-heading">
        <LoadingModal loading={loading}>
          <h2 id="usrs-heading">Listado de usuarios</h2>

          <table className="table table-striped table-hover">
            <colgroup>
              <col style={{width: "40%"}}/>
              <col style={{width: "25%"}}/>
              <col style={{width: "25%"}}/>
              <col style={{width: "10%"}}/>
            </colgroup>
            <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Correo</th>
              <th scope="col">Empresa</th>
              <th scope="col" className="text-center text-nowrap">Acciones</th>
            </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="align-middle">
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.company?.name ?? "N/A"}</td>
                  <td className="text-center">
                    <Link to={`/posts?userId=${user.id}`} className="btn btn-primary">
                      Ver publicaciones
                    </Link>
                  </td>
                </tr>
              ))}
              {!loading && !error && users.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-body-secondary py-4">
                    No se encontraron usuarios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </LoadingModal>
      </section>
    </>
  );
}

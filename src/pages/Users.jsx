export function Users() {
  return (
    <>
      <header>
        <h2>Usuarios</h2>
      </header>

      <section aria-labelledby="usrs-heading">
        <h2 id="usrs-heading">Listado de usuarios</h2>

        <table className="table table-striped table-hover">
          <colgroup>
            <col style={{ width: "40%" }}/>
            <col style={{ width: "25%" }}/>
            <col style={{ width: "25%" }}/>
            <col style={{ width: "10%" }}/>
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
          <tr>
            <td>JUAN PEREZ</td>
            <td>jp@hotmail.com</td>
            <td>N/A</td>
            <td>
              <a className="btn btn-outline-primary">Ver publicaciones</a>
            </td>
          </tr>
          </tbody>
        </table>
      </section>
    </>
  );
}

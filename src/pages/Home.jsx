import {Link} from "react-router";

export function Home() {
  return (
    <section className="py-4" aria-labelledby="home-title">
      <h1 id="home-title" className="display-5 fw-bold">Proyecto Kodigo</h1>
      <p className="lead">Este proyecto se desarrolló como parte del bootcamp WDFRT1 de Kodigo. Con React y la API de práctica JSONPlaceholder, puedes consultar usuarios, ver sus publicaciones y practicar cómo crear, editar y eliminar publicaciones. La API simula estos cambios.</p>
      <div className="d-flex flex-wrap gap-2 mt-4">
        <Link to="/users" className="btn btn-primary">Ver usuarios</Link>
        <Link to="/posts" className="btn btn-outline-primary">Ver publicaciones</Link>
      </div>
    </section>
  );
}

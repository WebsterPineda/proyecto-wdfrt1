import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {AppRoutes} from "@/routes/AppRoutes.jsx";
import {NavLink} from "react-router";

function App() {
  return (
    <>
      <nav className="navbar navbar-expand bg-body-tertiary border-bottom" aria-label="Navegación principal">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">Proyecto Kodigo</NavLink>
          <div className="navbar-nav flex-row flex-wrap gap-2">
            <NavLink end to="/" className={({isActive}) => `nav-link${isActive ? " active" : ""}`}>Inicio</NavLink>
            <NavLink to="/users" className={({isActive}) => `nav-link${isActive ? " active" : ""}`}>Usuarios</NavLink>
            <NavLink to="/posts" className={({isActive}) => `nav-link${isActive ? " active" : ""}`}>Publicaciones</NavLink>
          </div>
        </div>
      </nav>
      <main className="container-fluid py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <AppRoutes/>
          </div>
        </div>
      </main>
    </>
  )
}

export default App

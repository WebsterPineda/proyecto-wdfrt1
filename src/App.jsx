import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {Users} from "@/pages/Users.jsx";
import {AppRoutes} from "@/routes/AppRoutes.jsx";

function App() {
  return (
    <>
      <main className="container-fluid py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <AppRoutes />
          </div>
        </div>
      </main>
    </>
  )
}

export default App

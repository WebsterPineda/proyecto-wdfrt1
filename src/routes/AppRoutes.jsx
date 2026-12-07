import {Route, Routes} from "react-router";
import {Users} from "@/pages/Users.jsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="users" element={<Users/>}/>
    </Routes>
  )
}

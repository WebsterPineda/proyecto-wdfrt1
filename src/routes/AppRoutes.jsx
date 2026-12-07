import {Route, Routes} from "react-router";
import App from "@/App.jsx";
import {Users} from "@/pages/Users.jsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="users" element={<Users />} />
    </Routes>
  )
}

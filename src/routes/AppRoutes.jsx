import {Route, Routes} from "react-router";
import {Users} from "@/pages/Users.jsx";
import {Posts} from "@/pages/Posts.jsx";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="users" element={<Users/>}/>
      <Route path="posts" element={<Posts/>}/>
    </Routes>
  )
}
